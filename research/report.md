# Privora v0.1.0 · Detecting cumulative disclosure in AI chat drafts

## Abstract

On 1,500 synthetic prompts, English contextual rules raised exact-span F1 from 0.462 with validated patterns to 0.889. Across 420 scripted conversations, a category graph flagged 120 of 180 intended combinations and falsely flagged 60 of 240 negative examples. The experiment measures agreement with a narrow set of authored rules.

## Introduction and research questions

A city in one message can give more context to an age and birthday supplied elsewhere. Can linguistic cues improve structured detection? Does temporary category memory find combinations that individual checks miss? How much processing time does local analysis require?

## Related work

NIST IR 8053 describes de-identification and the risks of linking personal information [1]. Presidio [2] provides a reference point for comparing recognizers and anonymization methods. Privora uses a separate JavaScript implementation. No third-party detector or identity lookup participated in this experiment.

## System architecture

A content script reads a supported editor, normalizes selected characters without changing offsets, checks patterns and English cues, combines overlapping spans and offers right-to-left replacements. The graph keeps unique categories in page memory when enabled. A single high-risk credential can trigger a direct warning independently of linked exposure. No category graph estimates a person's actual identity.

## Dataset and experimental design

Run `node research/run.mjs` from the repository root. Each of 25 templates has 60 deterministic variants. The first 18 templates contribute one positive span each. Seven contribute benign messages. Some values repeat. Short, medium and long inputs add 0, 20 or 180 repetitions of a neutral instruction. Each of seven conversation templates has 60 variants. No real conversations are required.

The generated dataset.jsonl contains one object per line. Prompt records include size, scenario, text and expected type with zero-based UTF-16 start and exclusive end. Conversation records include messages and a Boolean expected link. IDs are unique within each record family. Results are exported as JSON and a local browser script.

Each method processes 100 warm-up prompts then one measured pass. The baseline runs candidate regexes. Validation adds format and checksum tests. Context adds linguistic triggers and suppressions. A true positive requires both boundaries and type. Wrong spans count as both a false positive and a miss. Precision divides true positives by predictions. Recall divides them by expected spans. F1 is their harmonic mean. Empty denominators return zero by convention. A benign message with any prediction is a false warning. A conversation is flagged if any turn completes a predefined combination. The independent baseline clears categories each turn.

## Results

| Method | TP | FP | FN | Precision | Recall | F1 | Mean / median / p95 ms |
|---|---:|---:|---:|---:|---:|---:|---|
| Pattern |360|180|720|.667|.333|.444|.0684 / .0103 / .1668|
| Validated |360|120|720|.750|.333|.462|.0651 / .0127 / .1397|
| Context |960|120|120|.889|.889|.889|.1050 / .0255 / .2047|

The contextual detector warned on 120 of 420 benign prompts. Independent checks found no three-turn combinations. Echo achieved precision and recall of .667, with 180 alerts in 420 conversations and a 25% false-warning rate on negative conversations. Median linked analysis took .0590 ms per conversation. Node v24.24.0 on AMD EPYC 7763 reported 63,780 KiB peak RSS for the entire process including data generation. These timings exclude browser interaction. See results.json for size strata and category counts.

## Discussion and error analysis

The school cue missed “I go to” and treated “My school is hosting a festival” as a school name. That second error created a spurious age-school-birthday combination. Misspelling birthday as “birthdy” prevented a link. Build references resembled telephone numbers. The experiment underlines why warnings should remain reviewable.

## Threats to validity, ethics and limitations

Development used these templates to refine rules. They are neither held out nor statistically independent. Repetition, English-only cues, single-entity labels and known combination rules simplify the task. Detector speed varies by host. The experiment does not measure browser reliability, protection against data collection, or real re-identification. No human subjects, real credentials or external identity datasets were used. Treat partial masking as potentially identifying.

## Conclusion and future work

Context improved coverage on the scripted cases but generated frequent false alarms. The graph identified combinations across turns while inheriting classification mistakes. A blinded multilingual set, browser memory measurements, human review and evaluation of a compact offline entity model are needed before broader claims.

## References

1. [Garfinkel, De-Identification of Personal Information, NIST IR 8053](https://www.nist.gov/publications/de-identification-personal-information)
2. [Presidio documentation](https://data-privacy-stack.github.io/presidio/)
