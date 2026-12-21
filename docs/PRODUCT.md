# Product specification

## Audience and goal

Job Hunter helps anyone who wants to automate parts of their job search. Users can find postings that match their criteria and turn confirmed experience from multiple documents into a CV tailored to a job description. Users can verify AI-generated claims and choose where to apply. Vietnamese is the default user-facing language. Keep source excerpts in their original language so users can verify them.

## Application workflow

1. **Create a profile.** Sign up, sign in, paste notes or README content, or upload `.txt`, `.md`, and PDFs with a text layer. The profile covers education, experience, projects, skills, publications, and awards.
2. **Confirm facts.** AI proposes each fact with an excerpt and its position in the source. Users can confirm, edit, or discard suggestions. The interface asks for clarification when a source omits the user's role or sources disagree about dates.
3. **Find an opportunity.** Search by role and location across public results from TopCV, VietnamWorks, Facebook, LinkedIn, and Indeed. Show the source and link to the original posting. Users can also paste a job description and confirm the organization, role, and application link when available. Show mandatory requirements, supporting evidence, and requirements that need more information.
4. **Prepare and approve the CV.** Create a CV from confirmed facts. Users can edit it directly or request a rewrite of one section. The review screen shows the full CV and application destination. After approval, users choose Markdown (`.md`) or LaTeX (`.tex`), download the CV, and submit it themselves. They can then mark the application as submitted.

Use product feedback to evaluate extensions such as scholarship applications, imports from additional URLs, and OCR.

## Acceptance criteria

| ID | Behavior to verify |
| --- | --- |
| P01 | A user can sign in, import at least two independent sources, and reopen their profile and sources. Requests to read or download another account's files are denied. |
| P02 | Each proposed fact opens the correct source excerpt. For a team project, the app asks about the user's role when the source leaves it unspecified. |
| P03 | For a pasted job description, the user can see which requirements have supporting evidence and which need confirmation before creating a CV. |
| P04 | Each AI-written bullet points to confirmed facts in the user's profile. The evaluation suite and the user's review check figures, dates, and responsibilities against the evidence. |
| P05 | The profile owner can download the approved revision in either Markdown or LaTeX. Both files reflect the same approved content. Editing the content or changing the destination creates a revision that requires approval before either format becomes available. |
| P06 | A job search by role and location returns eligible public postings with source labels and original links. Repeated results for the same posting appear once. A user can paste a job description when the search is empty or a posting lacks enough detail. |

## Product evaluation

Use synthetic profiles and labeled job descriptions to measure the share of extracted facts supported by their excerpts, the share of CV claims supported by evidence, and how many items users edit. In sessions with target users, measure the time from importing sources to a CV they are ready to approve. Use P01 through P05 to verify the application flow and P06 to verify search relevance, source links, and deduplication with Vietnamese queries.
