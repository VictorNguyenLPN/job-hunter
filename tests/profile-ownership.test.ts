import { randomBytes, randomUUID } from "node:crypto";
import { expect, test } from "vitest";

const origin = process.env.PROFILE_TEST_ORIGIN;

test.skipIf(!origin)(
  "registered accounts isolate profiles and source documents through their sessions",
  async () => {
    if (
      !origin ||
      !process.env.DATABASE_URL ||
      !process.env.BETTER_AUTH_SECRET
    ) {
      throw new Error(
        "Configure the test origin and an isolated PostgreSQL database before running this test.",
      );
    }

    function request(path: string, cookie?: string, init: RequestInit = {}) {
      const headers = new Headers(init.headers);
      if (cookie) headers.set("Cookie", cookie);
      if (init.method) headers.set("Origin", origin!);
      return fetch(new URL(path, origin), {
        ...init,
        headers,
        redirect: "manual",
      });
    }

    function json(method: string, body: object): RequestInit {
      return {
        method,
        body: JSON.stringify(body),
        headers: { "Content-Type": "application/json" },
      };
    }

    async function account(label: string, checkDuplicate = false) {
      const email = `${label}-${randomUUID()}@example.test`;
      const password = randomBytes(24).toString("base64url");
      const register = (password: string) =>
        request(
          "/api/auth/sign-up/email",
          undefined,
          json("POST", { name: label, email, password }),
        );
      const registration = await register(password);
      expect(registration.status).toBe(200);
      expect(await registration.json()).toMatchObject({ token: null });
      if (checkDuplicate) {
        const duplicate = await register(randomBytes(24).toString("base64url"));
        expect(duplicate.status).toBe(200);
        expect(await duplicate.json()).toMatchObject({ token: null });
      }

      const response = await request(
        "/api/auth/sign-in/email",
        undefined,
        json("POST", { email, password }),
      );
      expect(response.status).toBe(200);
      const cookie = response.headers
        .getSetCookie()
        .find((header) =>
          /^(?:__Secure-)?better-auth\.session_token=/.test(header),
        );
      if (!cookie) throw new Error("Sign-in did not set a session cookie.");
      return cookie.split(";", 1)[0];
    }

    async function upload(cookie: string, filename: string, content: string) {
      const form = new FormData();
      form.set("file", new File([content], filename));
      const response = await request("/api/profile/documents", cookie, {
        method: "POST",
        body: form,
      });
      expect(response.status).toBe(201);
      return (await response.json()) as {
        id: string;
        title: string;
        filename: string;
      };
    }

    const alice = await account("alice", true);
    const bob = await account("bob");
    const aliceProfile = {
      name: "Alice Test Profile",
      summary: "Alice synthetic profile notes",
    };
    const bobProfile = {
      name: "Bob Test Profile",
      summary: "Bob synthetic profile notes",
    };

    expect((await request("/api/profile")).status).toBe(401);
    expect((await request("/api/profile", alice)).status).toBe(404);
    const invalid = new FormData();
    invalid.set("file", new File(["Not a PDF"], "invalid.pdf"));
    expect(
      (
        await request("/api/profile/documents", alice, {
          method: "POST",
          body: invalid,
        })
      ).status,
    ).toBe(415);
    expect((await request("/api/profile", alice)).status).toBe(404);
    const firstContent = "Ghi chú nguồn của Alice\n";
    const first = await upload(alice, "Ghi chú.txt", firstContent);
    expect(await (await request("/api/profile", alice)).json()).toEqual({
      name: "alice",
      summary: "",
    });
    expect(
      (await request("/api/profile", alice, json("PUT", aliceProfile))).status,
    ).toBe(200);
    expect(
      (await request("/api/profile", bob, json("PUT", bobProfile))).status,
    ).toBe(200);
    expect(
      (
        await request(
          "/api/profile",
          bob,
          json("PUT", { ...bobProfile, ownerId: "alice" }),
        )
      ).status,
    ).toBe(400);

    const updatedProfile = {
      ...aliceProfile,
      summary: "Alice updated synthetic notes",
    };
    expect(
      (await request("/api/profile", alice, json("PUT", updatedProfile)))
        .status,
    ).toBe(200);
    expect(await (await request("/api/profile", alice)).json()).toEqual(
      updatedProfile,
    );
    expect(await (await request("/api/profile", bob)).json()).toEqual(
      bobProfile,
    );
    const profileFile = await request("/api/profile/download", bob);
    expect(profileFile.headers.get("content-disposition")).toContain(
      "attachment;",
    );
    expect(await profileFile.json()).toEqual(bobProfile);

    const second = await upload(
      alice,
      "README.md",
      "# Alice synthetic project\n",
    );
    const bobFile = await upload(bob, "README.md", "# Bob synthetic project\n");
    const firstPath = `/api/profile/documents/${first.id}`;
    const secondPath = `/api/profile/documents/${second.id}`;
    const bobPath = `/api/profile/documents/${bobFile.id}`;

    const aliceDocuments = await (
      await request("/api/profile/documents", alice)
    ).json();
    expect(aliceDocuments).toHaveLength(2);
    expect(aliceDocuments).toEqual(expect.arrayContaining([first, second]));
    expect(await (await request("/api/profile/documents", bob)).json()).toEqual(
      [bobFile],
    );
    expect((await request(`${firstPath}/download`)).status).toBe(401);
    expect(await (await request(firstPath, alice)).json()).toEqual(first);
    expect((await request(firstPath, bob)).status).toBe(404);
    expect((await request(`${firstPath}/download`, bob)).status).toBe(404);
    expect(
      (
        await request(
          firstPath,
          bob,
          json("PATCH", { title: "Unauthorized edit" }),
        )
      ).status,
    ).toBe(404);
    expect((await request(firstPath, bob, { method: "DELETE" })).status).toBe(
      404,
    );
    expect((await request(bobPath, alice)).status).toBe(404);

    const downloaded = await request(`${firstPath}/download`, alice);
    expect(downloaded.status).toBe(200);
    expect(downloaded.headers.get("cache-control")).toBe("private, no-store");
    expect(downloaded.headers.get("content-disposition")).toContain(
      "Ghi%20ch%C3%BA.txt",
    );
    expect(await downloaded.text()).toBe(firstContent);
    const bobDownload = await request(`${bobPath}/download`, bob);
    expect(bobDownload.status).toBe(200);
    expect(await bobDownload.text()).toBe("# Bob synthetic project\n");
    const renamed = await request(
      firstPath,
      alice,
      json("PATCH", { title: "Alice private source title" }),
    );
    expect(renamed.status).toBe(200);
    expect(await renamed.json()).toEqual({
      ...first,
      title: "Alice private source title",
    });

    const bobPage = await request("/profile", bob);
    expect(bobPage.status).toBe(200);
    const bobHtml = await bobPage.text();
    expect(bobHtml).toContain(bobProfile.summary);
    expect(bobHtml).not.toContain(updatedProfile.summary);
    expect(bobHtml).not.toContain("Alice private source title");

    expect(
      (await request("/api/profile", bob, { method: "DELETE" })).status,
    ).toBe(200);
    expect((await request("/api/profile/download", bob)).status).toBe(404);
    expect((await request(bobPath, bob)).status).toBe(404);
    expect(await (await request("/api/profile", alice)).json()).toEqual(
      updatedProfile,
    );
    expect((await request(`${firstPath}/download`, alice)).status).toBe(200);
    expect((await request(firstPath, alice, { method: "DELETE" })).status).toBe(
      200,
    );
    expect((await request(`${firstPath}/download`, alice)).status).toBe(404);
    expect(
      (await request("/api/profile", alice, { method: "DELETE" })).status,
    ).toBe(200);
    expect((await request(`${secondPath}/download`, alice)).status).toBe(404);
  },
  20_000,
);
