# cicd-docker-project

Miloudi Youcef, Chantin Noah, Ouazib Djamel.

## Description

This project automates the build, test, and deployment of a Node.js application using Docker and GitHub Actions.

## Application

The application is a REST API built with Express. It exposes four routes:

- `GET /health`: returns the status and current version.
- `GET /version`: returns the version.
- `GET /tasks`: returns the list of tasks.
- `POST /tasks`: creates a new task.

The version is set via the `APP_VERSION` environment variable, injected at build time using a Docker build argument.

## Stack

Node.js, Express, Docker, Docker Swarm, GitHub Actions, GitHub Container Registry, Oracle Cloud.

## CI pipeline

The CI pipeline runs on every push and every pull request. It installs dependencies, runs the test suite, and builds the Docker image to verify it compiles correctly.

## Release pipeline

The release pipeline triggers on tags matching `v*`. It runs three jobs in sequence.

`validate`: runs the tests on the tagged commit.

`publish`: builds the Docker image and pushes it to `ghcr.io` with the version tag.

`deploy`: connects to the production server via SSH, pulls the new image, deploys the stack with `docker stack deploy`, and checks the `/health` endpoint. If the health check fails, the pipeline rolls back to the previous image. If there is no previous version, it reports the failure and exits.

## Production server

The application runs on an Oracle Cloud VM. Docker Swarm manages the container. The update strategy is 'start-first', so the new container starts before the old one stops.

## Running locally

```bash
npm install
npm start
```

The app starts on port 3000.

## Tests

```bash
npm test
```

Tests use the built-in `node:test` module with no external test framework.
