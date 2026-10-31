# Submission checklist: local candidate and owner actions

This is a private, uncommitted local candidate for Cursor review. Nothing here certifies eligibility, records a film, publishes source, uploads media or submits an entry. The root CODEX_BUILD_RUN6_REPORT.md and evidence/run6 are the verification record for this change.

| Item | Repository artifact or verified capability | Remaining owner action |
| --- | --- | --- |
| Runnable judge story | README.md, RUN_GUIDE.md, one-command isolated demo, state-gated live Spark/Wonder flow | Rehearse the audited final candidate on the recording machine |
| Product and AI explanation | One-screen problem statement; actual returned model and latency; deterministic source/calculation boundary | Use actual successful takes; retain failures honestly |
| Security and tests | SECURITY_CONTROLS.md, encrypted state/quotas/export, consent/roles and regression tests | Cursor audit the complete diff and resolve findings before freeze |
| Architecture and provenance | docs/ARCHITECTURE.md, HACKATHON_CONTRIBUTIONS.md, docs/SOURCE_MANIFEST.json, docs/SHOT_ELIGIBILITY.md | Review actual contributors, new-work window, foundation eligibility, rights and declarations |
| Narration and caption draft | docs/DEMO_RUNBOOK.md, docs/CAPTIONS_DRAFT.srt | Record human narration, retime captions against actual footage, inspect all frames/audio |
| Final media | docs/VIDEO_QA.md describes acceptance | Film eligible work, edit exactly 180 seconds, create thumbnail, play back fully and record hashes |
| Account/model evidence | Retained real provider calls prove access and returned identity only | Verify applied credits, account permissions and any required independent host attestation |
| Source/video links | No external publication performed; source remains private | Obtain release authorization, publish only approved source/media, verify real links signed out |
| Form and bonus controls | docs/SUBMISSION_DRAFT.md, docs/CV_CHECKLIST.md, docs/RULES_AND_AWARDS.md | Inspect actual signed-in fields/limits/track/contributor/Representative/bonus controls and current official requirements |
| Submission | Prepared text only | Authorized Representative submits, saves receipt and reopens stored entry to verify exact values |
| Continued access / promotion | No post, outreach, vote or availability claim | Keep approved links available; verify optional mechanics and obtain separate promotion authorization |

Before freezing, repeat affected full checks after any Cursor changes. Record the audited candidate identity and source manifest. Do not describe an uncommitted diff as a frozen submission. Physical phone testing remains unverified; responsive browser emulation is separate evidence.

Encrypted export is the normal UI path. Use a separate strong passphrase and retain it securely apart from the packet. Plaintext JSON/Markdown downloads remain under Advanced and require explicit acknowledgement. To inspect an encrypted packet locally, securely provision FFR_EXPORT_PASSPHRASE and run `node hackathon/scripts/decrypt-export.mjs input.encrypted.json new-private-output.json`. The tool refuses an existing destination and intentionally produces plaintext. Do not show passphrases, operator tokens or environment values in footage.
