# Andraina

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.8.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.

---

## Backend endpoints for image upload (example)

This app expects a backend that exposes the following endpoints used by the Manage Clothes UI:

- POST /api/uploads/images — multipart/form-data with field `file`; responds with JSON `{ "filename": "uuid.jpg", "url": "/api/uploads/images/uuid.jpg" }`.
- POST /product — JSON body with product fields, e.g.:

```json
{
  "admin_id": 1,
  "product_name": "bob shirt",
  "product_price": 250000,
  "product_date": "2025-02-19T21:00:00.000+00:00",
  "product_quantity": 12,
  "url_image": "photos.jpg"
}
```

The app will display images at `http://localhost:8080/uploads/{filename}`. Ensure CORS is enabled for `http://localhost:4200` during development.
