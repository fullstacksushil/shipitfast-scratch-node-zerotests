# shipitfast-scratch-node-zerotests

A test target for shipitfast's Readiness check. It is the same minimal Node
project as `shipitfast-scratch-node`, with a lockfile and the Postgres in
`docker-compose.test.yml`, and a `test` script that runs `node --test`, but no
test files: the runner exits 0 having run zero tests ("# tests 0"). It has no
`.shipitfast/policy.yml`: the Node detection row resolves its Environment.
Expected result: `bootstrap`.
