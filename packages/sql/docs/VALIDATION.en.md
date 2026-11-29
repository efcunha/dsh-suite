# dsh-sql Validation Record

## 2026-10-28: 0.5.5

[Fixes and acceptance boundaries for this round](validation-0.5.5.en.md).

This page collects the validation history of the original README, preserving the versions, dates and scopes of that time. Automated tests, startup checks, browser operations and real-service acceptance are recorded separately and do not substitute for one another. The more detailed per-version acceptance files remain in the repository.

## 0.5.4 (2026-10-28)

- Windows / Node 24.16.0: 71 checks passed, including an optional integration regression against a real PostgreSQL 17.10. Test database, tables, functions and account are isolated fixtures.
- Reproduced in 0.5.3: after a query changed `default_transaction_read_only`, a following SELECT could write through a function. 0.5.4 rejects that write on the same real database, and the query always stays in a read-only transaction.
- Real PostgreSQL coverage: both states of the readOnly switch, bounded and unbounded queries, changing current-transaction settings, multi-command rejection, write-function rejection, recovery after an error, row truncation, cancellation and legitimate write via exec. On MySQL only the stream events and the connection lifecycle were validated with real mysql2 fixtures, without connecting to a real MySQL service.
- Official DSH 0.2.1-rc.3, native web version: the tool entry rejected the multi-statement and PRAGMA writes of the original Issue #3; the browser approval card showed the DROP that came after the 200-character limit and, on refusal, the real SQLite data remained intact. The browser used was Chrome in the background; the native Electron window was not validated.
- To run the optional PostgreSQL regression: write the connection object JSON into the `DSH_SQL_TEST_POSTGRES` environment variable on a dedicated test environment and run `pnpm test`; when it is not set, the integration item is explicitly skipped, without starting or downloading any database.

## Original Chinese record (translated)

Validation host: Harness `0.2.0-rc.1` built from the official source code (commit `407e65c8`) + Node `24.16.0` (2026-09-28). All 53 plugin checks passed in an isolated environment; in the same host, 18 plugins loaded together, registering 6 tools, with the tool schemas and the health-check contract approved. No real ports or external services were used in this round.

## Original English record

Validation host: Harness `0.2.0-rc.1` built from official sources (commit `407e65c8`) with Node `24.16.0` on 2026-09-28. All 53 plugin tests pass in an isolated environment; all 18 plugins mount together in one host registering 6 tools, with tool schemas and health-check contracts passing. No live ports or external services were exercised in this round.
