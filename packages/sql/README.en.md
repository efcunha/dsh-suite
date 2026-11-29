[Português (Brasil)](README.md) · **English**

# SQL

> **Inspect your schema first, then answer questions safely with bounded read-only queries and approval-gated writes.**

Database plugin for DeepSeek Harness (`>=0.2.2-rc.3`) supporting SQLite, MySQL, and PostgreSQL with a visual live Settings panel, one-click connectivity tests, engine-level read-only guards, column redaction, and explicit write approvals.

[![npm](https://img.shields.io/npm/v/dsh-sql)](https://www.npmjs.com/package/dsh-sql) [![downloads](https://raw.githubusercontent.com/STARDUSTLC666/dsh-suite/npm-downloads/assets/dsh-sql-downloads.svg)](https://www.npmjs.com/package/dsh-sql) [![total downloads](https://raw.githubusercontent.com/STARDUSTLC666/dsh-suite/npm-downloads/assets/dsh-sql-total-downloads.svg)](https://www.npmjs.com/package/dsh-sql)

**[Features](#features) · [Install](#install) · [Get Started in 3 Steps](#get-started-in-3-steps) · [Redis](#redis-plugin-in-this-repository) · [Full Guide](https://github.com/efcunha/dsh-database/blob/main/docs/USAGE.en.md)**

<picture>
  <source media="(prefers-color-scheme: dark) and (max-width: 640px)" srcset="https://raw.githubusercontent.com/efcunha/dsh-database/main/docs/assets/intro/workflow-en-mobile-dark.svg">
  <source media="(max-width: 640px)" srcset="https://raw.githubusercontent.com/efcunha/dsh-database/main/docs/assets/intro/workflow-en-mobile-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/efcunha/dsh-database/main/docs/assets/intro/workflow-en-dark.svg">
  <img src="https://raw.githubusercontent.com/efcunha/dsh-database/main/docs/assets/intro/workflow-en-light.svg" alt="Inspect the schema, then answer questions with data. · workflow illustration" width="100%">
</picture>

## Features

| Pillar | Capabilities |
| :--- | :--- |
| **Multi-Engine & Cloud TLS** | Manage SQLite, MySQL, and PostgreSQL via form fields or `url` URIs (`?sslmode=` and full `ssl` modes); passwords stay masked or load from `DSH_SQL_PASSWORD_<NAME>` |
| **Batch Schema Discovery** | List tables and PG materialized views by `schema`/`pattern`; inspect up to 20 tables concurrently for columns, defaults, PG `enumValues`, comments, indexes & foreign keys |
| **Engine-Level Read-Only** | `sql_query` enforces SQLite `PRAGMA query_only` and MySQL/PG `READ ONLY` transactions (with PG cursor reuse & server timeouts), emitting GFM Markdown, CSV, or JSON |
| **Redaction & Write Locks** | Lock writes globally or per connection via `readOnly`, and mask sensitive fields live via `redactColumns` (`[REDACTED]`) |
| **Approval-Gated Writes** | `sql_exec` supports parameterized multi-statement scripts while showing target DB, bound `params`, SQL text, and `⚠️` risk warnings (`DROP`/`TRUNCATE`/unfiltered writes) before execution |

## SQL tools

| Tool | What it does | Confirmation |
| :--- | :--- | :--- |
| `sql_list` | Lists connections, tests each one with `SELECT 1`, and shows read-only and SSL labels | no |
| `sql_health` | Tests every connection and summarizes the guardrails in force | no |
| `sql_schema` | Lists tables and views by `schema`/`pattern` and inspects columns, indexes, foreign keys, and enum values | no |
| `sql_stats` | Reports table and row counts plus per-table storage size | no |
| `sql_query` | Read-only query with `limit`, `params`, and `format` (`table` / `markdown` / `csv` / `json`) | no |
| `sql_exec` | Writes and DDL, with optional `params` or multi-statement scripts | **yes** |

## Install

Open **Plugins** in the DSH desktop app and install `dsh-sql`, or use the CLI:

```bash
dsh plugin --profile desktop add dsh-sql
```

For the web profile, replace `desktop` with `web` and restart DSH. Requires DSH `>=0.2.2-rc.3`.

<a id="start-using-it"></a>
## Get Started in 3 Steps

1. **Add and test connections (applies live)**: Open **DSH → Settings → Banco de dados** (also accessible via **Settings → Built-in Plugins → Banco de dados** or **Plugins → Banco de dados (`dsh-sql`)**), paste a `url` or fill host credentials, run one-click **Test / Test draft** connectivity checks, and toggle `readOnly` or `redactColumns` as needed.

   > The settings panel of this build is intentionally pinned to Brazilian Portuguese, whatever the DSH interface language is — so the menu entries above read «Banco de dados» rather than «SQL Databases».
2. **Explore schema first**: Run a health check and inspect table lists, columns, and foreign keys before querying live tables.
3. **Query safely, approve writes**: Read queries stay strictly bounded and read-only; writes display every statement and bound parameter in an approval card before running.

### Copy-Ready Prompts

- **Schema overview**: `Check my database connection health, list all tables with approximate row counts, and summarize how the core tables relate.`
- **Read-only CSV analytics**: `Inspect the orders and users columns first, then run a read-only query for order counts and revenue over the past 7 days by status as CSV.`
- **Careful update loop**: `Query order id = 42 first so I can verify the row, then run the update to mark it paid with confirmation, and re-query afterward.`

## Quick Troubleshooting Checklist

| Symptom | Likely Cause | Fix |
| :--- | :--- | :--- |
| Only `default (:memory:)` appears | No external database configured yet | Open **DSH → Settings → Banco de dados** (or **Settings → Built-in Plugins → Banco de dados** / **Plugins → Banco de dados**), add & test your connection, and save (applies live) |
| `ECONNREFUSED` / `ETIMEDOUT` | DB server down, wrong host/port, or firewall | Verify host, port, and server status in **Settings → Banco de dados**, click **Test**, or re-run health check |
| TLS/SSL certificate error | Cloud DB requires TLS or self-signed cert rejected | Configure `ssl` / `?sslmode=` (or `{ rejectUnauthorized: false }` / `ca` path) |
| `Access denied` / auth failed | Incorrect credentials | Update password in **Settings → Banco de dados** (verify with **Test**) or set `DSH_SQL_PASSWORD_<CONNECTION_UPPER>` |
| Write blocked under `never` policy | Session blocks interactive approval cards | Switch to interactive (`ask`) mode, or enable `readOnly` for read-only workflows |

## Plugin updates

Check updates at the bottom of native plugin details. Automatic checks are on by default; **automatic installation is off**. Suite-managed components update with their bundle.

## Redis plugin in this repository

This repository also publishes **`dsh-redis`**: Redis cache and datastore for DSH, with a bounded connection pool health-checked by `PING`, safe cursor-based scanning (never `KEYS`), a distributed lock with automatic renewal, a live settings panel, and the same approval-gated write protections.

### Redis installation

Open **Plugins** in the DSH desktop app and install `dsh-redis`, or use the command line:

```bash
dsh plugin --profile desktop add dsh-redis
```

On the web build, swap `desktop` for `web` and restart DSH. Requires DSH `>=0.2.2-rc.3`.

### Redis features

| Module | Main capabilities |
| :--- | :--- |
| **Multiple connections** | As many instances as you need (`cache`, `sessions`, `queue`…), each with its own host/port/database, TLS, key namespace prefix, and read-only flag; the password comes from a masked field or `DSH_REDIS_PASSWORD_<NAME>` |
| **Bounded, healthy pool** | Warmed up to `pool.min`, capped at `pool.max`, health-checked with `PING`, and idle connections past the timeout are dropped — Redis `connected_clients` does not grow forever |
| **Command governance** | A ceiling on in-flight operations, a queue with back-pressure, a per-command timeout, and automatic retries **only** for idempotent commands (`INCR` is never retried) |
| **Safe scanning** | `redis_scan` uses the `SCAN` cursor, respects `maxKeys`, and reports truncation; the blocking `KEYS` command is not exposed |
| **Distributed lock** | Atomic acquisition (`SET NX PX`), token-guarded release and renewal through Lua scripts, and a watchdog that renews held locks so a long critical section never loses the lock to TTL expiry |
| **Three protection layers** | Read-only mode (global and per connection), human approval before every write (connection, key, and value on the card), and a block on destructive tools (`redis_del` ships disabled) |

### Get started with Redis in 3 steps

1. **Configure the connection**: open **DSH Settings → Redis** (also via **Settings → Integrated plugins → Redis** or **Plugins → Redis (`dsh-redis`)**), fill in host/port/database, and click **Test**. With nothing configured, the plugin uses the local Redis at `127.0.0.1:6379/0`.
2. **Explore before writing**: ask for the connection list and a key scan (`redis_list` and `redis_scan`) to learn what exists.
3. **Write with approval**: every write goes through a card showing the connection, key, and value; `redis_del` only appears after enabling **Destructive tools**, and `readOnly` blocks every write.

### Redis tools

| Tool | What it does | Confirmation |
| :--- | :--- | :--- |
| `redis_list` | Lists connections, pings each one, and shows the guardrails in force | no |
| `redis_scan` | Cursor-based scan with a key limit | no |
| `redis_get` | Reads a key and returns it deserialized | no |
| `redis_set` | Writes a key, with optional TTL | **yes** |
| `redis_del` | Deletes one or more keys | **yes** + requires `allowDestructive` |
| `redis_exists` / `redis_ttl` / `redis_type` | Existence, remaining TTL, and stored type | no |
| `redis_hgetall` / `redis_hset` | Read and write hash fields | `hset`: **yes** |
| `redis_incrby` | Atomically increments (or decrements) a counter | **yes** |
| `redis_lock` / `redis_unlock` | Distributed lock with an opaque token | no |

Full guide, configuration, and library usage: [`packages/redis`](packages/redis) · [Usage guide](packages/redis/docs/USAGE.en.md) · [Reference](packages/redis/docs/REFERENCE.en.md) · [Release notes](packages/redis/CHANGELOG.md)

## Repository layout

Monorepo with two independently publishable plugins:

| Path | Package | Contents |
| :--- | :--- | :--- |
| `./` (root) | `dsh-sql` | Database plugin: `sql_*` tools, visual Settings panel, SQLite/MySQL/PostgreSQL adapters, and tests |
| `packages/redis/` | `dsh-redis` | Redis plugin: pool, codecs, key-prefix namespacing, distributed lock, and approval-gated tools |
| `docs/` | — | `dsh-sql` usage guide, full reference, and validation record (pt-BR and English) |
| `packages/redis/docs/` | — | `dsh-redis` usage guide, reference, and validation record (pt-BR and English) |
| `test/` | — | `dsh-sql` suite (`node --test`); the Redis suite lives in `packages/redis/test/` |
| `scripts/` | — | Client-panel build, release-note generation/localization, and an example SSH tunnel |

To develop, run this at the root (the `packages/redis` directory has the same commands):

```bash
npm install
npm run build   # tsc + client panel + release notes
npm test        # build + node --test
```

## Documentation & feedback

- [Usage guide](https://github.com/efcunha/dsh-database/blob/main/docs/USAGE.en.md) · [Full reference](https://github.com/efcunha/dsh-database/blob/main/docs/REFERENCE.en.md) · [Release notes](https://github.com/efcunha/dsh-database/blob/main/CHANGELOG.md) · [Validation history](https://github.com/efcunha/dsh-database/blob/main/docs/VALIDATION.en.md)
- Stars, [Issues](https://github.com/efcunha/dsh-database/issues), and [PRs](https://github.com/efcunha/dsh-database/pulls) are welcome (strip credentials first).

## License

[MIT](https://github.com/efcunha/dsh-database/blob/main/LICENSE)

<a id="what-it-does"></a>
<a id="requirements-and-configuration"></a>
