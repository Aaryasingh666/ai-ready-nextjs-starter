const plopConfig = (plop) => {
  plop.setWelcomeMessage("What would you like to generate?");

  // ─── Page generator ─────────────────────────────────
  plop.setGenerator("page", {
    description: "Create a route page in src/app/<name>/page.tsx",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Page name (PascalCase, e.g. About):",
        validate: (v) => {
          const normalized = v.toLowerCase().replace(/[\s\-_]/g, "");

          // 1. Root page — manual only
          if (normalized === "home" || normalized === "homepage") {
            return "Home is src/app/page.tsx (root route) — create it manually. gen:page generates sub-routes only.";
          }

          // 2. Special file — manual only
          if (normalized === "notfound") {
            return "NotFound is src/app/not-found.tsx (special file) — create it manually. gen:page generates sub-routes only.";
          }

          // 3. PascalCase required
          if (!/^[A-Z][a-zA-Z0-9]*$/.test(v)) {
            return "Use PascalCase (start with a capital letter)";
          }

          // 4. "Page" suffix redundant — file is already page.tsx
          if (v.endsWith("Page")) {
            return `Drop the "Page" suffix — Next.js file is already page.tsx. Try "${v.slice(0, -4)}" instead.`;
          }

          return true;
        },
      },
    ],
    actions: [
      {
        type: "add",
        path: "src/app/{{kebabCase name}}/page.tsx",
        templateFile: "generators/templates/page.hbs",
      },
    ],
  });

  // ─── Component generator ────────────────────────────
  plop.setGenerator("component", {
    description: "Generate a React component",

    prompts: [
      {
        type: "input",
        name: "folder",
        message: " select Component folder",
        choices: [
          { name: "common (default)", value: "common" },
          { name: "layout", value: "layout" },
          { name: "user", value: "user" },
          { name: "Create a new folder", value: "new" },
        ],
        default: "common",
        validate: (value) =>
          /^[a-z][a-zA-Z0-9]*$/.test(value.trim()) ||
          "Use camelCase folder name (e.g. common, userProfile)",
      },
      {
        type: "input",
        name: "name",
        message: "Component name (e.g. Card, user-profile, userProfile):",
        validate: (value) => {
          const normalized = value.trim().replace(/[^a-zA-Z0-9]+/g, " ");

          return normalized.length > 0 || "Please enter a valid component name";
        },
      },
      {
        type: "confirm",
        name: "isClient",
        message: 'Add "use client" directive?',
        default: false,
      },
    ],

    actions: [
      {
        type: "add",
        path: "src/components/{{folder}}/{{pascalCase name}}.tsx",
        templateFile: "generators/templates/component.hbs",
      },
    ],
  });

  // ─── Service generator ──────────────────────────────
  plop.setGenerator("service", {
    description: "Create a service + types pair (follows users pattern)",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Resource name (singular, camelCase, e.g. product):",
        validate: (v) =>
          /^[a-z][a-zA-Z0-9]*$/.test(v) || "camelCase, start lowercase",
      },
      {
        type: "input",
        name: "plural",
        message: "Plural form (e.g. products):",
        default: (a) => `${a.name}s`,
      },
    ],
    actions: [
      {
        type: "add",
        path: "src/types/{{name}}.ts",
        templateFile: "generators/templates/service-type.hbs",
      },
      {
        type: "add",
        path: "src/services/{{plural}}.ts",
        templateFile: "generators/templates/service.hbs",
      },
    ],
  });

  // ─── Hook generator ─────────────────────────────────
  plop.setGenerator("hook", {
    description: "Create a custom hook in src/hooks/",
    prompts: [
      {
        type: "input",
        name: "name",
        message:
          "Hook name (without 'use' prefix, camelCase, e.g. Fetch → useFetch):",
        validate: (v) =>
          /^[a-z][a-zA-Z0-9]*$/.test(v) || "camelCase, start lowercase",
      },
    ],
    actions: [
      {
        type: "add",
        path: "src/hooks/use{{pascalCase name}}.ts",
        templateFile: "generators/templates/hook.hbs",
      },
    ],
  });

  // ─── CRUD generator ─────────────────────────────────
  plop.setGenerator("crud", {
    description:
      "Create a full CRUD module (page, types, service, DAL, actions, Tabs, List, CreateForm, EditForm)",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Resource name (singular camelCase, e.g. product):",
        validate: (v) => {
          if (!/^[a-z][a-zA-Z0-9]*$/.test(v))
            return "camelCase, start lowercase (e.g. product, blogPost)";
          return true;
        },
      },
      {
        type: "input",
        name: "plural",
        message: "Plural form (e.g. products):",
        default: (a) => `${a.name}s`,
        validate: (v, answers) => {
          if (!/^[a-z][a-zA-Z0-9]*$/.test(v))
            return "camelCase, start lowercase";
          if (v === answers.name)
            return "Plural must differ from singular (e.g. product → products)";
          return true;
        },
      },
    ],
    actions: [
      // 1. Page (route) — FIRST
      {
        type: "add",
        path: "src/app/{{kebabCase plural}}/page.tsx",
        templateFile: "generators/templates/crud-page.hbs",
      },
      // 2. Types
      {
        type: "add",
        path: "src/types/{{name}}.ts",
        templateFile: "generators/templates/crud-service-types.hbs",
      },
      // 3. Service
      {
        type: "add",
        path: "src/services/{{plural}}.ts",
        templateFile: "generators/templates/crud-service.hbs",
      },
      // 4. DAL
      {
        type: "add",
        path: "src/data/{{plural}}.ts",
        templateFile: "generators/templates/crud-dal.hbs",
      },
      // 5. Actions
      {
        type: "add",
        path: "src/actions/{{plural}}.ts",
        templateFile: "generators/templates/crud-actions.hbs",
      },
      // 6. Tabs
      {
        type: "add",
        path: "src/components/{{name}}/{{pascalCase name}}Tabs.tsx",
        templateFile: "generators/templates/crud-tabs.hbs",
      },
      // 7. List
      {
        type: "add",
        path: "src/components/{{name}}/{{pascalCase name}}List.tsx",
        templateFile: "generators/templates/crud-list.hbs",
      },
      // 8. CreateForm
      {
        type: "add",
        path: "src/components/{{name}}/{{pascalCase name}}CreateForm.tsx",
        templateFile: "generators/templates/crud-create-form.hbs",
      },
      // 9. EditForm
      {
        type: "add",
        path: "src/components/{{name}}/{{pascalCase name}}EditForm.tsx",
        templateFile: "generators/templates/crud-edit-form.hbs",
      },
    ],
  });
};

export default plopConfig;
