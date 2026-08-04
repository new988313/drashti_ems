
# Verification Plan: 'No Rows Found' Dark Theme

1.  **Enable Dark Mode**: Ensure the application is in dark mode.
2.  **Navigate to Leave Tickets**: Go to the Leave Tickets page.
3.  **Trigger Empty State**:
    *   Use the search bar to search for a non-existent term (e.g., "xyz123").
    *   Verify the message says "**No rows found**".
4.  **Verify Styling**:
    *   The background of the "No rows found" cell should be **dark gray** (`#1e1e1e`).
    *   The text "**No rows found**" should be **WHITE** (`#ffffff`).
    *   It should **NOT** be black (which was the previous issue caused by row styling overrides).
