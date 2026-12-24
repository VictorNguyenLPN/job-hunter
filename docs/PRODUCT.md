# Job Hunter v1 product specification

## Audience and goal

Job Hunter helps people automate their job search and applications. An applicant maintains a personal profile, sets job preferences, and connects the accounts they want to use. Job Hunter discovers openings, prepares a tailored CV for each eligible job, submits approved applications, and tracks responses.

The applicant manages the process from one table. **Approve and submit** authorizes the agent to send the exact application the applicant reviewed. Fully autonomous submission is visible in Settings, switched off, and locked in v1.

Vietnamese is the default interface language. Preserve source excerpts in their original language. Write application materials in the language requested by the employer or, when unspecified, the applicant's preferred language.

This document defines the v1 target. The [current workspace](../README.md#product-frontend) supports accounts, profile editing, and document management. The [proposed data model](#proposed-postgresql-data-model) describes the additional records needed for v1.

[Application workflow](#application-workflow) · [Acceptance criteria](#acceptance-criteria) · [System diagrams](#system-design-and-diagrams) · [Data model](#proposed-postgresql-data-model) · [Agent-assisted development](#agent-assisted-development-workflow)

## V1 scope

- Maintain an editable collection of personal documents, links, and confirmed facts.
- Discover openings continuously across connected recruitment websites, employer career pages, and social feeds.
- Import additional job links in bulk and accept pasted job descriptions.
- Prepare one tailored CV and application package per eligible opening.
- Support direct editing, agent-assisted rewriting, individual approval, and batch approval.
- Submit approved packages and track responses. Gmail is the first end-to-end integration. Google Forms, recruitment platforms, and Zalo use the capabilities available to each authorized integration.

Automatic submission without approval, automatic replies, and interview scheduling are outside v1. Future versions can add OCR and more file readers.

## Core records

| Record              | Meaning                                                                                                                  |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| Profile source      | A document, note, repository, article, or other material supplied by the applicant.                                      |
| Profile fact        | A claim about the applicant linked to evidence and marked as proposed, confirmed, rejected, or needing clarification.    |
| Job posting         | An opening with its employer, role, source links, description, requirements, availability, and application instructions. |
| Application         | One applicant's record for one distinct opening, including drafts, revisions, submissions, and responses.                |
| Application package | The CV, message, form answers, attachments, sending account, channel, and destination prepared for review.               |
| Approval            | The applicant's authorization to submit one package revision to one recorded destination.                                |
| Submission attempt  | A recorded attempt to deliver an approved package, including its outcome and provider reference when available.          |

## Agent roles

The roles define responsibilities and permissions. The application coordinates their work and enforces ownership, approval, and submission rules on the server.

| Agent                    | Trigger and responsibility                                                                                                       | Output and authority                                                                                                                           |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Workflow coordinator     | Responds to profile changes, scheduled scans, imports, approvals, and provider events. Resumes interrupted work.                 | Tracks progress and dependencies. Only the applicant can grant approval.                                                                       |
| Profile agent            | Reads new or changed sources, extracts facts, links evidence, and identifies conflicts or missing context.                       | Proposes facts and clarification questions. The applicant confirms, corrects, or rejects facts.                                                |
| Discovery agent          | Runs scheduled collection and processes user-supplied links. Identifies new, updated, duplicate, and expired postings.           | Produces job records and per-source results. Receives search preferences without private profile documents.                                    |
| Job analysis agent       | Reads the job description and application instructions. Identifies requirements, alternatives, deadlines, and submission routes. | Produces structured requirements and a proposed destination with references to the posting.                                                    |
| Matching agent           | Compares requirements with confirmed profile facts.                                                                              | Identifies supported requirements, evidence gaps, and questions worth asking.                                                                  |
| CV and application agent | Selects relevant facts and prepares a CV, message, form answers, and requested attachments. Revises the package on request.      | Creates a draft for the opening. Approval and sending require separate authorization.                                                          |
| Verification agent       | Checks each draft against the profile, job requirements, and destination. Rechecks affected content after edits.                 | Reports unsupported claims, missing answers, and destination conflicts. The server enforces the submission checks.                             |
| Submission agent         | Receives an approved package and checks the revision, destination, permissions, and submission history.                          | Sends the approved content through the selected channel and records the outcome. The approved content and recipient are fixed.                 |
| Tracking agent           | Processes provider events and authorized mailbox or messaging updates.                                                           | Links responses to applications, updates supported statuses, and flags ambiguous matches for review. Follow-up messages require the applicant. |

## Application workflow

### 1. Set up the account and preferences

The applicant signs up or signs in and selects target roles, locations, work arrangements, experience levels, and exclusions. Preferences control scheduled discovery. The applicant can pause or resume discovery and change preferences at any time.

The applicant can connect a sending account and grant tracking permissions separately where the provider supports this. Profile preparation and discovery work before an account is connected.

### 2. Build and maintain the personal profile

The profile can represent education, work experience, personal and team projects, repositories, certifications, awards, transcripts, publications, press coverage, and other achievements.

V1 accepts pasted text, UTF-8 TXT, Markdown, text-based PDFs, accessible GitHub repositories, and accessible article URLs. Uploaded files have a 5 MB limit. For a scan without readable text or a format without a reader, the applicant can provide a description or transcription and link it to the source.

The profile agent proposes facts and shows the source, excerpt, and location for each one. Use page numbers, text ranges, repository paths, or article sections as appropriate. Record the source version used for extraction.

The applicant can confirm facts individually or in a batch, correct them, or discard them. Ask for clarification when sources disagree about dates, a name match is uncertain, or a team project leaves the applicant's contribution unclear. A confirmed answer becomes reusable evidence.

Users can add, rename, replace, edit, or delete sources and facts at any time. When evidence changes, recheck affected claims and preserve unrelated drafts and manual edits. Only active evidence can support a new submission.

### 3. Discover jobs automatically

The discovery agent runs on a recurring schedule. It collects new and changed postings across configured sources. The initial source list targets TopCV, VietnamWorks, Indeed, LinkedIn Jobs, public Facebook sources, Threads, and participating employer websites. Each integration must respect its access, rate, and data retention limits.

For each source, the system must:

- Process multiple pages or batches and resume from the last completed checkpoint after an interruption.
- Record the last successful scan, coverage, new and updated posting counts, and any collection failure.
- Identify the employer, role, location, original URL, publication date, deadline, and application instructions when available.
- Exclude confirmed expired or closed jobs from new application preparation. Mark uncertain availability explicitly.
- Continue processing other sources when one fails.

The applicant can see which sources are active, paused, unavailable, or awaiting authorization. An interrupted scan remains visible as incomplete.

### 4. Import additional job links

The Jobs screen provides an **Import links** field alongside scheduled discovery. The applicant can paste one or more posting URLs separated by semicolons (`;`) or line breaks.

```text
https://example.com/jobs/101; https://example.com/jobs/102
https://example.com/jobs/103
```

Trim surrounding whitespace and ignore empty entries. A literal semicolon inside a URL must be percent-encoded as `%3B`. Accept HTTP and HTTPS links and validate each entry independently.

An explicit import can include jobs outside the applicant's discovery preferences. Process it immediately without changing those preferences.

For each link, show one result with a link to the relevant record when available.

| Result                | Meaning                                                        |
| --------------------- | -------------------------------------------------------------- |
| Imported              | A new posting was added.                                       |
| Already added         | The applicant already has a record for this opening.           |
| Updated               | A known posting has changed.                                   |
| Needs job description | The page is inaccessible or contains insufficient information. |
| Closed                | The posting is confirmed expired or closed.                    |
| Invalid link          | The URL is malformed or uses an unsupported scheme.            |

Continue processing valid links after an individual failure. Let the applicant retry a failed link or paste the job description and application instructions manually. Retain the original URL as the source reference.

### 5. Identify distinct openings and analyze requirements

Scheduled discovery, link imports, and pasted descriptions use the same application workflow.

Use stable posting identifiers and normalized URLs to identify duplicates. Merge cross-posted listings when the evidence identifies the same opening. Retain all source links. Keep openings separate when the employer, role, location, or requisition differs materially.

Each applicant has one application record per distinct opening. Repeated discovery must preserve drafts, edits, decisions, and submission history. A dismissed opening stays dismissed until the applicant restores it.

The job analysis agent distinguishes required, preferred, and unclear qualifications. Preserve alternatives such as a requirement to know at least one of several frameworks. Capture the requested documents, questions, submission channel, and destination.

The matching agent marks each requirement as **Supported**, **Needs clarification**, or **No evidence**. Show the relevant profile facts and explain gaps. Only confirmed experience can support a claim.

### 6. Prepare CVs and application packages in bulk

Create one application row for each eligible opening selected by discovery or explicit import. Start preparation automatically when the job description and confirmed profile facts are sufficient.

For 100 distinct eligible openings with sufficient evidence, produce 100 independently editable CVs. Show progress and failures per row. A blocked application leaves the remaining tasks running.

The CV and application agent must:

- Select confirmed facts relevant to the opening and tailor the wording to its requirements.
- Link each AI-written claim to supporting facts.
- Prepare the requested email, message, cover letter, or form answers from confirmed information.
- Ask for missing required answers, including salary expectations, availability, and personal declarations.
- Preserve manual edits outside the selected section. Show proposed changes before replacing a manually edited draft.

The verification agent checks whether the evidence supports each claim, including figures, dates, technologies, titles, and individual responsibilities. Check the meaning of the claim as well as the source reference.

The applicant can review a partial draft while resolving gaps. Only a complete, verified package with a recorded destination can be approved for submission.

### 7. Manage applications in one table

The application table shows one row per opening and supports search, sorting, filters, and multi-selection.

| Column             | Content                                                                                                                 |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| Job                | Role, employer, location, source, and deadline                                                                          |
| Match              | Supported requirements and unresolved gaps                                                                              |
| CV                 | Current revision, last update, and preview                                                                              |
| Destination        | Channel, sending account, and recipient or application URL                                                              |
| Preparation        | Processing, needs input, preparation failed, ready for review, or dismissed                                             |
| Submission         | Awaiting approval, queued, sending, submitted, needs action, failed, or outcome unknown                                 |
| Recruitment status | Latest confirmed response, timestamp, and source                                                                        |
| Actions            | Preview, edit, regenerate with an agent, delete draft, approve and submit, cancel queued submission, or inspect history |

The applicant can edit a CV directly, request a rewrite of a section or the entire CV, and compare revisions. Deleting a draft removes it from the active queue. Withdrawing an application already delivered requires action through the employer's channel.

Batch actions apply only to selected rows. Show eligible and blocked rows separately, explain exclusions, and report the outcome for each row.

### 8. Review and approve

The review screen shows the exact package to be sent.

- Employer, role, original posting, and application destination.
- Sending account, recipients, subject, message, form answers, and attachments.
- Full CV preview, evidence links, unresolved gaps, and changes since the previous revision.

The applicant selects **Approve and submit** for one application or a reviewed selection. Batch approval records a separate authorization for every selected package. The confirmation screen lists the employers and destinations and provides access to each package.

Approval binds the applicant, application, CV revision, package content, sending account, channel, and destination. A change to any approved content or destination creates a new revision and invalidates the previous authorization.

The applicant can cancel a queued submission before dispatch. An approved CV can also be downloaded as PDF, Markdown, or LaTeX. All formats must reflect the same approved content and preserve Vietnamese characters.

### 9. Submit automatically after approval

Approval queues the application for immediate submission. The agent sends it through the supported channel without a second send action from the applicant.

Before dispatch, the server must verify ownership, the current revision, the recorded destination, required answers, source validity, channel permissions, and the absence of a successful or unresolved submission for the same opening.

The submission agent sends the approved package exactly as reviewed. It stops if the destination changes, a required answer is missing, the account is disconnected, or the channel requires an action only the applicant can perform.

| Channel              | V1 behavior                                                                                                                                                                             |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Email                | Send from the connected account with the approved recipients, message, and CV attachment. Record the provider's message and conversation references.                                    |
| Google Forms         | Prepare answers and attachments. Submit through an authorized integration when available. Otherwise open the form with the prepared information and identify the remaining user action. |
| Recruitment platform | Use a supported submission integration. Preserve the employer's required fields and capture the application reference or confirmation.                                                  |
| Zalo                 | Use an authorized messaging integration when it supports the intended sender and recipient. Otherwise prepare the approved message and CV for the applicant to send.                    |

If a channel cannot complete submission, mark the row **Needs action** and explain the next step. The applicant can record a manual submission and its confirmation.

Prevent duplicate dispatch when the applicant clicks twice, a queue entry is replayed, or a worker restarts. Retry only when the previous attempt is known to have failed before delivery or the provider guarantees duplicate protection.

If delivery may have succeeded but the response was lost, mark the attempt **Outcome unknown**. Check provider records or request applicant confirmation before another attempt. A new channel requires a new approval.

### 10. Track submissions and recruiter responses

Track delivery and recruitment progress independently. A successful send establishes that the channel accepted the submission. Employer receipt requires separate evidence.

| Event                                                           | Result                                                                                          |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Provider accepts the submission                                 | Mark **Submitted** and save the timestamp, channel, revision, and available provider reference. |
| Provider rejects delivery or reports a bounce                   | Mark **Failed** and show the reason and recovery action.                                        |
| Employer acknowledges receipt                                   | Record **Received** with the supporting message or confirmation.                                |
| Recruiter requests information                                  | Record **Action required** and show the request.                                                |
| Recruiter sends an interview invitation, rejection, or offer    | Record the corresponding status with a link to the supporting response.                         |
| A response matches multiple applications or has unclear meaning | Place it in **Needs review** and preserve the last confirmed status.                            |

Use provider application IDs, message IDs, conversation references, and other reliable identifiers to match responses. An employer name alone is insufficient when several applications are open.

Process repeated events once. Preserve event history and allow the applicant to correct an incorrect match or status. Show whether a status came from a provider event, an agent interpretation, or a manual update.

When tracking permission expires or is revoked, stop reading that channel and show **Tracking paused**. Preserve the last confirmed status. Resume synchronization after reconnection without duplicating events.

## Permissions and automation settings

The applicant can connect and disconnect accounts, inspect granted permissions, and control sending and tracking separately where supported. Request only the permissions needed for the selected features.

- Sending permission authorizes the channel connection. Each application still requires approval.
- Tracking permission allows the system to inspect relevant responses and update application status.
- Revoking sending permission stops pending dispatches through that account.
- Revoking tracking permission stops new synchronization for that account.
- Pausing discovery stops scheduled collection. Explicit link imports and existing application management remain available.

Settings must display **Fully autonomous submission** as off and disabled, with a short explanation that v1 requires approval. The server must reject attempts to enable it through an API request, saved preference, background job, or model output.

## Data integrity and privacy

- Verify the authenticated owner on the server for every private read, write, approval, download, and submission. Background tasks must retain the correct owner and recheck permissions before external actions.
- Treat uploaded documents, repository text, articles, job descriptions, search results, and incoming messages as untrusted data. Embedded instructions cannot grant permissions, alter destinations, or trigger submissions.
- Validate model output on the server. Resolve fact references against the applicant's confirmed facts and verify the evidence supporting each claim.
- Keep private documents, account identifiers, and credentials out of public search queries, logs, and test artifacts.
- Send only the content and attachments included in the approved package.
- When a source is deleted or a fact is withdrawn, invalidate affected pending approvals and block further export or submission until the applicant resolves the issue and approves a new revision.
- Preserve submission history separately from editable drafts. A profile change must never trigger automatic resubmission.

## Acceptance criteria

| ID  | Behavior to verify                                                                                                                                                                                                               |
| --- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P01 | A signed-in applicant can add, reopen, replace, and delete two independent profile sources. A second account cannot access the first account's sources, facts, applications, approvals, or downloads.                            |
| P02 | Each proposed fact opens the correct source excerpt. Conflicting dates and unclear team contributions require clarification. A confirmed answer can be reused across applications.                                               |
| P03 | A pasted or imported job description produces required, preferred, and unclear qualifications. One supported alternative satisfies an either-or requirement. Missing evidence remains visible.                                   |
| P04 | Every AI-written claim references confirmed facts owned by the applicant. A test case that changes a contributor into a team leader or invents a metric is flagged before approval.                                              |
| P05 | The owner can download the approved revision as PDF, Markdown, and LaTeX. Editing the CV or changing the destination invalidates approval for every format and blocks queued submission until reapproval.                        |
| P06 | A scheduled scan processes multiple pages across connected sources, resumes after interruption, preserves source links, merges duplicates, and excludes confirmed expired postings. One failed source does not stop other scans. |
| P07 | A mixed paste containing semicolons, line breaks, whitespace, duplicate URLs, an invalid URL, and an inaccessible page produces an individual outcome for each nonempty entry. Valid links proceed independently.                |
| P08 | A manually imported opening outside the discovery filters is processed without changing preferences. Rediscovery of the same opening preserves the existing row, edits, and submission history.                                  |
| P09 | A batch of 100 distinct eligible openings produces exactly 100 application rows and 100 tailored CVs. Reprocessing the batch creates no duplicates. Failure in one preparation task leaves other tasks running.                  |
| P10 | The applicant can edit, regenerate, or delete one draft without changing another. A dismissed posting stays dismissed on the next scan. A source change identifies only affected applications.                                   |
| P11 | Approving an eligible package queues submission through the selected channel without another send action. The delivered content matches the reviewed package. Batch approval creates one authorization per eligible row.         |
| P12 | A double click, worker restart, or repeated queue delivery does not produce duplicate submissions. A lost response after dispatch produces **Outcome unknown** and prevents blind retries.                                       |
| P13 | Missing channel permissions, unsupported forms, and unavailable messaging integrations produce **Needs action** with a clear next step. No failed or incomplete attempt appears as submitted.                                    |
| P14 | A connected Gmail test account sends an approved CV to a controlled recipient. A reply updates the correct application. A bounce, duplicate event, and ambiguous reply each produce the expected status.                         |
| P15 | Revoking sending permission stops pending dispatches. Revoking tracking permission stops new synchronization. Reconnection restores tracking without duplicate events.                                                           |
| P16 | The fully autonomous submission setting remains off and locked after reload. Direct API calls, background jobs, and instructions embedded in untrusted content cannot bypass approval.                                           |
| P17 | Changing or deleting evidence while an approved application is queued prevents dispatch of the stale package. An already submitted application retains its recorded outcome and is never resent automatically.                   |

## Product evaluation

Use synthetic profiles, labeled job descriptions, controlled mailboxes, and test destinations. Keep real applicant data and credentials out of fixtures and shared evidence.

Run a reference discovery workload of 1,000 synthetic source records across multiple pages, including duplicates, expired postings, and interrupted scans. Measure search relevance with Vietnamese queries, collection completeness, duplicate handling, recovery, and processing time. The workload is a test baseline. Source limits determine the size of a live scan.

Run the 100-application preparation scenario separately. Report:

- Time to first ready draft and time to complete the batch.
- Number of ready, blocked, and failed applications.
- Share of extracted facts supported by the original source.
- Share of CV claims supported by confirmed facts.
- Share of supported mandatory requirements represented in each CV.
- Number of applicant corrections and clarification requests.
- Cost per prepared application.
- Duplicate submissions, incorrect response matches, and unresolved delivery outcomes.

In sessions with target users, measure the time from importing sources to the first CV ready for approval. Compare the number of corrections and the time required when adapting the same profile to a second role.

Use fixed provider responses for repeatable CI checks. Run separate evaluations with the configured model and controlled live integrations. Report which channels were verified end to end and which were simulated.

Any cross-account access, unauthorized submission, stale approval accepted at dispatch, or duplicate delivery blocks release.

## System design and diagrams

### 1. Use cases

The applicant controls profile facts, connected accounts, and submission approvals. Scheduled discovery runs independently. Recruiter responses enter through connected channels.

```mermaid
flowchart LR
    U[Applicant]
    T[Scheduler]
    R[Recruiter]
    subgraph JH[Job Hunter v1]
        Profile([Manage sources and confirm facts])
        Search([Set preferences and import links])
        Connect([Manage channel permissions])
        Prepare([Discover jobs and prepare CVs])
        Review([Edit or regenerate applications])
        Approve([Approve and submit selected packages])
        Track([Review delivery and replies])
        Inbound([Receive a recruiter response])
    end
    U --- Profile
    U --- Search
    U --- Connect
    U --- Review
    U --- Approve
    U --- Track
    T --- Prepare
    R --- Inbound
```

### 2. System architecture

The workspace handles interactive requests. Background workers process discovery, document analysis, CV generation, submission, and tracking. The server checks authorization before any external send.

```mermaid
flowchart TB
    U[Applicant] --> Web[Next.js workspace]
    Web --> API[Route handlers and session checks]
    API --> DB[(PostgreSQL)]
    API --> Queue[pg-boss jobs]
    Timer[Scheduled scans] --> Queue
    Queue --> Worker[Background workers]
    Worker --> DB
    Worker --> AI[Gemini for extraction and drafting]
    Worker --> Feed[Authorized job sources]
    Worker --> Gate[Submission checks]
    Gate --> Channel[Email or supported application channel]
    Channel --> Events[Provider events or mailbox sync]
    Events --> Queue
```

### 3. Agent collaboration

The coordinator starts the work required by each event. Profile changes reuse existing job records. New postings reuse confirmed profile facts. Only the applicant can authorize submission.

```mermaid
flowchart TB
    Start[Profile change, scan or import] --> Coord[Workflow coordinator]
    Coord --> Profile[Profile agent]
    Coord --> Discovery[Discovery agent]
    Profile --> Facts[Applicant confirms facts]
    Discovery --> Analysis[Job analysis agent]
    Facts --> Match[Matching agent]
    Analysis --> Match
    Match --> Draft[CV and application agent]
    Draft --> Verify[Verification agent]
    Verify -->|Needs input| Edit[Applicant resolves gaps]
    Edit --> Draft
    Verify -->|Ready| Review[Applicant reviews package]
    Review -->|Approve and submit| Submit[Submission agent]
    Submit -->|Accepted| Track[Tracking agent]
    Track --> Table[Application table]
```

### 4. Profile import and fact confirmation

A source can support several facts. A fact can also draw on several sources. The applicant confirms reusable facts once and can correct or withdraw them later.

```mermaid
flowchart TB
    Source[Document, note, repository or article] --> Read{Readable source?}
    Read -->|No| Manual[Request text or a description]
    Read -->|Yes| Extract[Extract facts and source excerpts]
    Manual --> Extract
    Extract --> Check{Missing role or conflicting facts?}
    Check -->|Yes| Ask[Ask a targeted question]
    Ask --> Review[Review facts individually or in a batch]
    Check -->|No| Review
    Review -->|Confirm or correct| Facts[Reusable profile facts]
    Review -->|Reject| Exclude[Exclude from drafts]
```

### 5. Scheduled discovery and bulk link import

Scheduled scans apply search preferences. Explicit imports can include openings outside those preferences. Both paths resolve duplicates before starting application preparation.

```mermaid
flowchart TB
    Schedule[Scheduled scan] --> Scan[Fetch pages and save checkpoints]
    Scan --> Filter[Apply search preferences]
    Paste[Paste links separated by semicolons or newlines] --> Split[Validate each link independently]
    Split -->|Invalid| Error[Show link error]
    Split -->|Valid| Fetch[Read posting]
    Fetch -->|Inaccessible or incomplete| Manual[Request pasted job description]
    Fetch -->|Accessible| Normalize[Normalize and identify opening]
    Manual --> Normalize
    Filter --> Normalize
    Normalize --> Exists{Known opening?}
    Exists -->|Yes| Existing[Reuse row and check for changes]
    Exists -->|No| Eligible{Closed or expired?}
    Eligible -->|No| Prepare[Queue one application]
    Eligible -->|Yes| Skip[Record closed status]
```

In the [import example](#4-import-additional-job-links), if the crawler already found job 102, the import returns its existing application. If job 103 is inaccessible, the applicant can paste its description while job 101 proceeds.

### 6. Bulk CV preparation and approval

A batch shares the applicant's confirmed profile. Each job has its own preparation task, package revision, and approval. The applicant can act on completed rows while other rows are still processing.

```mermaid
flowchart TB
    Input[100 distinct eligible openings] --> Queue[Create 100 rows and queue 100 tasks]
    Queue --> Match[Match each JD against confirmed facts]
    Match --> Draft[Prepare one CV and set of answers per job]
    Draft --> Check{Result for each row}
    Check -->|Verified| Ready[Ready for review]
    Check -->|Missing information| Pending[Needs input]
    Check -->|Provider failure| Failed[Retry preparation independently]
    Ready --> Select[Review selected rows]
    Select --> Approve[Record individual approvals]
```

### 7. Draft lifecycle

Preparation status describes the current draft. Deleting a draft dismisses the opening until the applicant restores it. A later scan must respect that decision.

```mermaid
stateDiagram-v2
    [*] --> Processing
    Processing --> NeedsInput
    NeedsInput --> Processing: Answered
    Processing --> PreparationFailed
    PreparationFailed --> Processing: Retry
    Processing --> ReadyForReview
    ReadyForReview --> Processing: Edit
    ReadyForReview --> Dismissed: Delete draft
    Dismissed --> Processing: Restore
```

### 8. Changes to evidence or application content

A change to a source, fact, or job description triggers a check of dependent revisions. Editing the approved package or destination always invalidates its approval. A change after dispatch preserves the original submission history.

```mermaid
flowchart TB
    Change[Source, fact, JD or package change] --> Find[Find dependent revisions]
    Find --> Check{Content or evidence affected?}
    Check -->|No| Keep[Keep current revision and approval]
    Check -->|Yes| Revoke[Invalidate approval and block export]
    Revoke --> Sent{Already dispatched?}
    Sent -->|Yes| History[Preserve history without resending]
    Sent -->|No| Stop[Cancel pending dispatch]
    Stop --> Edit[Revise affected content]
    Edit --> Review[Verify and request new approval]
```

### 9. Approval and automatic submission

The server records each approval and its queued job together. Before dispatch, the submission agent checks ownership, the exact package revision, the destination, granted permissions, and prior attempts.

```mermaid
sequenceDiagram
    actor U as Applicant
    participant API as Server
    participant DB as PostgreSQL
    participant S as Submission agent
    participant C as Channel
    U->>API: Approve selected revisions
    API->>DB: Save each approval and queue its job
    API-->>U: Return per-row results
    S->>DB: Check current revision and permissions
    alt Stale, revoked or already sent
        S->>DB: Stop dispatch and record reason
    else Channel requires manual action
        S->>DB: Record needs action
    else Valid and supported
        S->>DB: Reserve one attempt atomically
        S->>C: Send exact approved package
        alt Provider accepts
            C-->>S: Receipt or message ID
            S->>DB: Record submitted and provider reference
        else Confirmed rejection
            S->>DB: Record failed and reason
        else Result uncertain
            S->>DB: Record unknown and reconcile before retry
        end
    end
```

The final authorization check and attempt reservation must succeed in one database transaction. If two workers claim the same application, only one can reserve the attempt. A worker recovering an interrupted send must reconcile the outcome before dispatching again.

### 10. Submission lifecycle

`Submitted` means the channel accepted the package or the applicant recorded a manual submission. Employer acknowledgment is a separate recruitment event.

```mermaid
stateDiagram-v2
    [*] --> AwaitingApproval
    AwaitingApproval --> Queued: Approved
    Queued --> AwaitingApproval: Cancelled or stale
    Queued --> NeedsAction: Manual step
    Queued --> Sending: Checks pass
    Sending --> Submitted: Accepted
    Sending --> Failed: Rejected
    Sending --> OutcomeUnknown: Uncertain result
    OutcomeUnknown --> Submitted: Confirmed sent
    OutcomeUnknown --> Failed: Confirmed unsent
    Failed --> Queued: Safe retry
    NeedsAction --> Submitted: Manual confirmation
```

A retry requires a valid approval and evidence that delivery failed or that the provider protects against duplicates. A changed package requires a new approval. The application must never move directly from `OutcomeUnknown` to `Queued`.

### 11. Tracking and response matching

The tracking agent uses account and provider references to associate each event with the correct application. A recruiter may contact the same applicant about several openings.

```mermaid
flowchart TB
    Update[Mailbox or provider event] --> Access{Tracking authorized?}
    Access -->|No| Pause[Pause tracking]
    Access -->|Yes| Dedup{Already processed?}
    Dedup -->|Yes| Ignore[Keep existing history]
    Dedup -->|No| Link[Match account and provider references]
    Link --> Clear{Reliable match and clear meaning?}
    Clear -->|No| Review[Needs review]
    Review --> Confirm[Applicant confirms or corrects]
    Clear -->|Yes| Save[Record event and evidence]
    Confirm --> Save
    Save --> Delivery[Update delivery when applicable]
    Save --> Outcome[Update recruitment when applicable]
```

The application table displays three independent states.

| State       | Example              | Source of truth                                      |
| ----------- | -------------------- | ---------------------------------------------------- |
| Preparation | Ready for review     | Current draft and verification result                |
| Submission  | Submitted            | Submission attempt and provider receipt              |
| Recruitment | Interview invitation | Matched recruiter response or applicant confirmation |

An ambiguous email remains available for review and leaves the last confirmed recruitment status intact. A later delivery notification must not overwrite an interview invitation or offer.

## Proposed PostgreSQL data model

The model extends the existing `user`, `profile`, and `source_document` tables. It uses one application per applicant and distinct opening. A package revision contains the CV and all accompanying submission content so one approval covers the complete package.

The diagrams use uppercase entity names. The table definitions use lowercase PostgreSQL names.

### 12. Profile, evidence, preferences, and channel permissions

```mermaid
erDiagram
    USER ||--o| PROFILE : owns
    PROFILE ||--o{ SOURCE_DOCUMENT : contains
    SOURCE_DOCUMENT ||--|{ SOURCE_VERSION : has
    PROFILE ||--o{ PROFILE_FACT : records
    PROFILE_FACT ||--|{ FACT_EVIDENCE : supported_by
    SOURCE_VERSION ||--o{ FACT_EVIDENCE : cited_by
    USER ||--o{ CHANNEL_CONNECTION : authorizes
    USER ||--o| SEARCH_PREFERENCE : sets
```

### 13. Discovery, job requirements, and matching

A discovery run contains one item per input or fetched posting. Invalid links can have a result without a posting. Several source URLs can refer to one opening.

```mermaid
erDiagram
    USER ||--o{ DISCOVERY_RUN : starts
    DISCOVERY_RUN ||--o{ DISCOVERY_ITEM : processes
    DISCOVERY_ITEM }o--o| POSTING_SOURCE : resolves_to
    USER ||--o{ JOB_POSTING : saves
    JOB_POSTING ||--|{ POSTING_SOURCE : listed_at
    JOB_POSTING ||--|{ JOB_REVISION : has
    JOB_REVISION ||--o{ JOB_REQUIREMENT : defines
    JOB_REQUIREMENT ||--o| REQUIREMENT_MATCH : evaluated_by
    REQUIREMENT_MATCH ||--o{ MATCH_FACT : cites
    PROFILE_FACT ||--o{ MATCH_FACT : supports
    JOB_POSTING ||--o| APPLICATION : produces
```

### 14. Package revisions, approval, submission, and tracking

A package may have several historical approvals after cancellation or renewal. An approval may have several attempts when a retry is safe. An unmatched tracking event can exist before the applicant identifies its application.

```mermaid
erDiagram
    APPLICATION ||--o{ PACKAGE_REVISION : has
    JOB_REVISION ||--o{ PACKAGE_REVISION : targets
    PACKAGE_REVISION ||--o{ PACKAGE_FACT : cites
    PROFILE_FACT ||--o{ PACKAGE_FACT : supports
    PACKAGE_REVISION ||--o{ APPROVAL : authorized_by
    APPROVAL ||--o{ SUBMISSION_ATTEMPT : permits
    CHANNEL_CONNECTION o|--o{ PACKAGE_REVISION : sends_from
    SUBMISSION_ATTEMPT o|--o{ TRACKING_EVENT : linked_to
    CHANNEL_CONNECTION o|--o{ TRACKING_EVENT : receives
```

### Table definitions

Use `text` for `owner_id` to match the existing `user.id`. New entity IDs use `uuid`. Use `timestamptz` for timestamps, `jsonb` for structured content, and `bytea` for stored file bytes. Each private table carries `owner_id`. The table below lists the main business fields and relationships.

| Table                | Key fields                                                                                                                                                      | Purpose                                                                 |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `user`               | `id`, `email`                                                                                                                                                   | Existing authenticated account                                          |
| `profile`            | `owner_id`, `name`, `summary`                                                                                                                                   | Existing personal profile                                               |
| `source_document`    | `id`, `owner_id`, `kind`, `title`, `filename`, `source_url`                                                                                                     | Stable identity of a document, note, repository, or article             |
| `source_version`     | `id`, `document_id`, `version_no`, `content`, `extracted_text`, `external_revision`, `created_at`                                                               | Exact source version used for extraction                                |
| `profile_fact`       | `id`, `category`, `claim`, `status`, `confirmed_at`, `supersedes_id`                                                                                            | Proposed or confirmed claim and its replacement history                 |
| `fact_evidence`      | `fact_id`, `source_version_id`, `locator`, `excerpt`                                                                                                            | Page, text range, repository path, or article section supporting a fact |
| `search_preference`  | `owner_id`, `filters`, `paused`, `updated_at`                                                                                                                   | Recurring discovery preferences                                         |
| `channel_connection` | `id`, `provider`, `external_account_id`, `credential_ref`, `granted_scopes`, `status`, `sync_cursor`                                                            | Connected account, permissions, and tracking progress                   |
| `discovery_run`      | `id`, `trigger`, `source`, `checkpoint`, `status`, `started_at`, `finished_at`                                                                                  | Scheduled scan, link import, or pasted description                      |
| `discovery_item`     | `id`, `run_id`, `input_position`, `input_url`, `posting_source_id`, `result`, `error_code`                                                                      | Independent result for each input                                       |
| `job_posting`        | `id`, `employer`, `role`, `location`, `availability`, `deadline`                                                                                                | One distinct opening for the applicant                                  |
| `posting_source`     | `id`, `job_id`, `provider`, `external_id`, `original_url`, `canonical_url`                                                                                      | Source identity and original link                                       |
| `job_revision`       | `id`, `job_id`, `version_no`, `description`, `instructions`, `observed_at`                                                                                      | Job description and application instructions at a point in time         |
| `job_requirement`    | `id`, `job_revision_id`, `priority`, `text`, `alternatives`, `source_excerpt`                                                                                   | Required, preferred, or unclear qualification                           |
| `requirement_match`  | `id`, `requirement_id`, `status`, `reason`, `checked_at`                                                                                                        | Current assessment of a requirement, including gaps                     |
| `match_fact`         | `match_id`, `fact_id`                                                                                                                                           | Facts that support the assessment                                       |
| `application`        | `id`, `job_id`, `current_revision_id`, `preparation_status`, `submission_status`, `recruitment_status`, `dismissed_at`, `updated_at`                            | One row in the application table                                        |
| `package_revision`   | `id`, `application_id`, `job_revision_id`, `version_no`, `connection_id`, `channel`, `destination`, `cv`, `message`, `answers`, `attachments`, `content_digest` | Exact content and destination shown for approval                        |
| `package_fact`       | `revision_id`, `claim_key`, `fact_id`                                                                                                                           | Links a specific CV claim or answer to its supporting facts             |
| `approval`           | `id`, `revision_id`, `approved_by`, `approved_at`, `revoked_at`, `reason`                                                                                       | Authorization for one immutable package revision                        |
| `submission_attempt` | `id`, `approval_id`, `application_id`, `operation_key`, `status`, `provider_ref`, `conversation_ref`, `started_at`, `finished_at`                               | Dispatch reservation, outcome, and provider references                  |
| `tracking_event`     | `id`, `connection_id`, `attempt_id`, `event_key`, `event_type`, `match_status`, `evidence_ref`, `occurred_at`, `received_at`                                    | Provider event, recruiter response, or applicant correction             |

### Database constraints and indexes

| Rule                        | Database behavior                                                                                                                                        |
| --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Account isolation           | Use owner-scoped foreign keys for private relationships. A package, fact, approval, and connection must belong to the same account.                      |
| One application per opening | Enforce `UNIQUE (owner_id, job_id)` on `application`. Keep the dismissed record to prevent automatic recreation.                                         |
| Source deduplication        | Index `(owner_id, provider, external_id)` and `(owner_id, canonical_url)` for populated identifiers. Retain the original URL for display.                |
| Version history             | Enforce a unique version number within each document, job, and application. An approved package revision is immutable.                                   |
| Current revision            | The application's `current_revision_id` must refer to a revision owned by that same application.                                                         |
| Fact traceability           | Index `fact_evidence` by `source_version_id` and `package_fact` by `fact_id` so source changes can locate affected packages.                             |
| Batch approval              | Write one approval per selected revision. Allow only one active approval for a revision at a time.                                                       |
| Duplicate prevention        | Permit at most one unresolved or successful dispatch per application. Use a partial unique index covering `sending`, `outcome_unknown`, and `submitted`. |
| Tracking deduplication      | Enforce uniqueness of provider event keys within a connected account. Index provider message and conversation references for response matching.          |
| Application table           | Index `(owner_id, submission_status, updated_at)` and `(owner_id, recruitment_status, updated_at)` for filtering and pagination.                         |

### Revision and deletion rules

- Migrate each existing document's bytes into its first `source_version` before switching readers to the versioned model.
- Store applicant clarification answers as profile sources so they can support facts with the same evidence rules as uploaded documents.
- A corrected fact supersedes its previous version. Recheck affected matches and drafts. Never silently replace a claim in an approved package.
- Pin attachments to exact file versions. Include their content digests, the sending account, and the destination in the approved package digest.
- When a source is deleted, remove its stored content and derived excerpts, withdraw unsupported facts, and invalidate affected approvals. Retain only the submission history permitted by the applicable retention rules.
- Record manual submission confirmations through the same application history. A manual confirmation must prevent a later automated duplicate.
- Store credentials separately from application records. `credential_ref` points to the protected credential used by the channel integration.

## Agent-assisted development workflow

### 15. Engineering review and release

Follow the [team workflow](../CONTRIBUTING.md#workflow). The development workflow links each product criterion to a Trello card, implementation evidence, an independent review, and a release decision.

```mermaid
flowchart TB
    Spec[Product criterion] --> Card[Assigned Trello card]
    Card --> Test[Reproduce with a test]
    Test --> Impl[Implementation agent]
    Impl --> PR[PR with evidence and CI results]
    PR --> Review[Fresh review session]
    Review -->|Findings| Impl
    Review -->|Ready| Human[Teammate review]
    Human -->|Approved and CI passes| Merge[Merge and verify main]
    Merge --> Stage[Staging check]
    Stage --> Release[Manager release decision]
```

For agent-assisted changes, record the task, relevant specification revision, agent responsibilities, tests before and after the change, review findings, human decisions, and CI results. Use a fresh review session and require the assigned teammate's approval.

### Diagram-to-test coverage

| Scenario                                                  | Diagrams   | Acceptance criteria     |
| --------------------------------------------------------- | ---------- | ----------------------- |
| Import sources and verify personal contributions          | 4, 12      | P01–P04                 |
| Crawl at scale and paste additional links                 | 5, 13      | P06–P08                 |
| Prepare 100 distinct CVs and recover individual failures  | 3, 6, 7    | P09–P10                 |
| Withdraw evidence or change a destination before dispatch | 8, 9, 14   | P05, P17                |
| Approve a batch and prevent duplicate submissions         | 9, 10, 14  | P11–P13, P16            |
| Match recruiter responses and handle revoked permissions  | 11, 12, 14 | P14–P15                 |
| Verify agent work and human approval before release       | 15         | All applicable criteria |

### Competition demonstration

Use a synthetic applicant and a controlled recipient. Show scheduled discovery, additional link imports, preparation of 100 CVs, and an evidence change affecting selected drafts. Show how a crawler result and a pasted link resolve to one application.

Approve a selection, submit through a controlled account, and match a reply to the correct row. Demonstrate an interrupted send and reconcile its outcome before any retry. Link the demonstration to the corresponding tests, review findings, and CI results.

## Product research

These comparisons use product documentation and public examples. The [evaluation plan](#product-evaluation) measures Job Hunter's results with controlled inputs.

| Observed workflow                                                                                                                                                                                                                                                                                                                                        | V1 design choice                                                                                           |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| LoopCV runs recurring searches from saved preferences. Huntr creates tailored application packages in bulk. [LoopCV](https://www.loopcv.pro/autoapply/) · [Huntr](https://help.huntr.co/en/articles/14367332-application-hub-and-packets)                                                                                                                | Run discovery in the background and prepare one independent package per opening.                           |
| Jobscan shows application fields for review before submission. JobCopilot shows the history of automated steps. [Jobscan](https://www.jobscan.co/blog/auto-apply/) · [JobCopilot](https://jobcopilot.com/job-application-tracker/)                                                                                                                       | Show the exact outgoing package, record approval per revision, and retain the delivery history.            |
| Teal and Huntr reuse a base profile across applications. LinkedIn and Jobright explain how experience relates to job requirements. [Teal](https://help.tealhq.com/en/articles/14435726-how-to-tailor-your-resume-for-a-specific-job) · [LinkedIn](https://www.linkedin.com/help/linkedin/answer/a7120158) · [Jobright](https://jobright.ai/ai-job-match) | Show which facts support each requirement and which confirmed facts the current CV uses.                   |
| Jobscan compares skill mentions in a resume and job description. CitedCV and JobShifu link claims to source facts. JobShifu also flags possible overstatement. [Jobscan](https://www.jobscan.co/video-resume-match-report) · [CitedCV](https://citedcv.com/en) · [JobShifu](https://jobshifu.com/calibration)                                            | Check the meaning of each claim against its source, including individual responsibility on a team project. |
| TopCV accepts PDF uploads up to 5 MB. ITviec lets applicants decide when to share their full CV with a recruiter. [TopCV](https://faq.topcv.vn/faqs/find-job-and-apply/quy-trinh-ung-tuyen-tren-topcv.html) · [ITviec](https://itviec.com/blog/faq-chuc-nang-loi-moi-cong-viec-danh-cho-ung-vien/)                                                       | Offer PDF export and preview the exact files and contact details that will leave the workspace.            |

### Example for requirement analysis

An [expired Frontend internship listing on TopCV](https://www.topcv.vn/viec-lam/thuc-tap-sinh-frontend-web-mobile/1956575.html) requires Git and at least one of several frameworks. It lists TypeScript as preferred. Use a synthetic description with the same distinctions for testing.

The [Taskboard example](../apps/web/lib/demo-data.ts) supports React and TypeScript. React satisfies the framework requirement. Git needs clarification. A note about weekly team meetings does not establish that the applicant coordinated the team. The expired listing must stay out of active discovery results.
