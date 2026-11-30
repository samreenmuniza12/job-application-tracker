# RoleTrail

## Live demo

[Open RoleTrail](https://my-roletrail.vercel.app/)

A responsive job application tracker built with React and JavaScript.

## Features

- Add applications with company, role, applied date, and status
- Plan an optional next action and follow-up date
- See Overdue, Due today, or Upcoming follow-up labels using the browser's local date
- Edit, reschedule or clear follow-ups; legacy saved records remain compatible
- Edit applications with prefilled fields and cancel unsaved edits
- Confirm or cancel deletion
- Search by company or role, ignoring case and surrounding spaces
- Combine search with status filtering
- Sort by applied date, newest or oldest first
- View summary counts derived from application records
- Save applications across refreshes using localStorage
- Preserve an empty personal list after deleting the last entry
- Display storage error messages when loading or saving fails
- Responsive layout, labelled inputs, focus styles, and skip navigation
- Compact desktop application rows and a stacked mobile layout
- Focused workspace navigation and readable status accents
- Search toolbar above results, live result counts, and clear-filter actions
- Summary counts for total applications, in-progress applications, interviews, and offers
- Calendar-date validation and defensive date rendering
- Recovery screen for invalid saved data, with a backup download before an explicitly confirmed reset

## Demo and personal entries

The dashboard initially displays four labelled fictional demo records.
Demo records cannot be edited or deleted.
Adding your first application replaces the demo records with your personal list.
Personal applications persist in this browser when storage is available.
Deleting every personal application preserves an empty list across refreshes.
Closing and reopening the add form preserves an unfinished add draft.
Saving edits preserves the application's ID; cancelling discards unsaved edits.

## Follow-up planning

Next action and follow-up date are optional. A date requires a nonblank action and cannot be earlier than the applied date. An action can be saved without a date. To finish a step, edit the application, use Clear follow-up, then Save changes; this removes the reminder rather than keeping a completion history.

Follow-up labels update at local midnight and when the browser tab becomes active. They are on-screen indicators only: there are no emails, push notifications, or background reminders when the app is closed. Dates may be in the past so existing overdue tasks can be recorded. Follow-ups are shown for any application status when explicitly set.

Existing records without these optional fields still load. New fields are validated before loading and saving; malformed saved follow-ups use the existing data recovery flow without overwriting the original data.

## Stack

React, JavaScript, Vite, Tailwind CSS, ESLint, Vitest, React Testing Library, and jsdom.
Development environment: Node.js 22.20.0.

## Run locally

Run these commands in PowerShell:

    git clone https://github.com/samreenmuniza12/job-application-tracker.git
    cd job-application-tracker
    npm.cmd ci
    npm.cmd run dev

Open the exact Local URL printed by Vite.
Keep the server terminal open.

## Quality checks

    npm.cmd test
    npm.cmd run lint
    npm.cmd run build

Watch tests during development:

    npm.cmd run test:watch

Preview the production build:

    npm.cmd run build
    npm.cmd run preview

All 73 automated tests pass. They cover:
- Storage round trips, missing data, and saved empty lists
- Malformed JSON, invalid record structures, and unsupported statuses
- Storage read and write failures
- Adding applications, demo replacement, and restoring saved entries
- Editing without changing IDs or creating duplicates
- Cancelling and confirming deletion
- Combined search and status filtering, including no-match recovery
- Date sorting without modifying stored records
- Follow-up add/edit/clear flows, local date labels, midnight refresh, validation and legacy storage compatibility

Lint and production build pass.
Manual keyboard, form validation, and mobile layout checks passed.

## Data and limitations

Applications are stored in localStorage for the current browser and site origin.
There is no backend, authentication, or cross-device synchronization.
Clearing site data removes saved applications.
When saving fails, changes may be lost on refresh.
Storage validation checks record structure, nonempty identity fields, unique IDs, supported statuses, and valid calendar dates between 1900 and 9999.
Invalid saved data is preserved until the user explicitly chooses to start a fresh list.
The recovery screen offers a download of the original saved data; the download is a backup, not an automatic repair or import.
Stored values are also validated before writing.
It does not comprehensively validate every stored field value.
Form validation is separate from storage validation.

## Project structure

- src/components/ui: shared UI components
- src/components/layout: layout components
- src/components/applications: form, cards, list, and summary
- src/data: fictional sample records
- src/pages: dashboard and behavior tests
- src/services: storage functions and tests
- src/test: shared test setup

## Git workflow

main -> dev -> feature/* or fix/*

Create feature or fix branches from dev.
Merge them into dev through pull requests.
Merge verified releases from dev into main through pull requests.
Use Create a merge commit.

## Learning approach

Built module by module with AI-assisted guidance and code review.

## Screenshots

Desktop and mobile follow-up editing in the local app.

### Desktop

![RoleTrail desktop follow-up form](docs/screenshots/desktop.png)

### Mobile

![RoleTrail mobile follow-up form](docs/screenshots/mobile.png)
