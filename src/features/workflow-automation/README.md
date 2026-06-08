# Workflow Automation Feature

This module is a placeholder for the **Workflow Automation** feature.

## Structure

```
src/features/workflow-automation/
├── components/   # React components for Workflow Automation pages
│   ├── manager/  # Manager specific components
│   └── rep/      # Rep specific components
├── hooks/        # Custom React hooks
├── services/     # API service layer
├── mocks/        # Mock data for development
└── types/        # TypeScript type definitions
```

## Routes

| Route | Description |
|:---|:---|
| `/workflow-automation` | Workflow Automation main page |

## Getting Started

1. Add your components to `components/`
2. Define API types in `types/`
3. Create service functions in `services/`
4. Add mock data in `mocks/` (use `@shared/config/env` to check `ENV.USE_MOCK_DATA`)
5. Wire up routes in `src/app/(dashboard)/workflow-automation/`

## Import Convention

Use the `@workflow-automation/` path alias:

```tsx
import { MyComponent } from '@workflow-automation/components/MyComponent';
import { myService } from '@workflow-automation/services/myService';
```
