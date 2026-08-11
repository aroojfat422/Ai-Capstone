\# FE-04 Workflow Comparison: Round 1 vs Round 2



\## Overview



For this feature, I built an AI prompt box in two independent rounds. Round 1 used a vague prompt and accepted the generated result with minimal direction. Round 2 used a precise prompt with file references, constraints, expected behavior, and a verification step requiring tests. The two branches were then compared using Git diff.



\## Round 1



Round 1 produced a visually good prompt-box interface, but the implementation had limited functional behavior. The Send button was not very clear in its interaction, there was no clear loading feedback while submitting, and prompt validation was minimal. The implementation also had no automated tests. The result looked reasonable visually, but more manual review and functional improvements were needed.



\## Round 2



Round 2 improved both functionality and maintainability. The prompt area was changed into a real HTML form with a submit event. Validation was moved into a separate `prompt-logic.js` module, which handles empty, whitespace-only, and non-string input. A validation message, `aria-invalid`, `aria-describedby`, and an accessible form heading were added.



The loading state was also made explicit with an `isLoading` state, disabled submit behavior, a loading class, and `aria-busy`. The response section received an accessible heading relationship. These changes made the interaction clearer and improved accessibility.



\## Specific Diff and Verification



The Git comparison showed 9 changed files, with 274 insertions and 87 deletions. Round 2 added two test files. The prompt logic tests cover empty, whitespace-only, non-string, and trimmed input. Server tests cover invalid requests, missing prompts, mock responses, and serving the main page.



Running `npm test` produced \*\*10 passing tests and 0 failures\*\*. This verification step gave more confidence than relying only on visual inspection.



\## Review Effort and AI Mistake



Round 1 required more manual review because functional states and edge cases were not clearly implemented. Round 2 required more planning initially, but the precise specification and automated tests reduced uncertainty during review.



One limitation I caught in the Round 1 result was that the AI focused mainly on the visual prompt box and did not provide enough functional feedback for sending a prompt. In particular, the Send interaction lacked a clear loading state and proper validation feedback. Round 2 addressed these issues explicitly.



\## Project Rules Learned



1\. Prompt forms must validate empty and whitespace-only input before submission.

2\. Interactive states such as loading must be communicated visually and with appropriate ARIA attributes.

3\. New prompt logic or server behavior must include automated tests before the feature is considered complete.



