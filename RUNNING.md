# How to run the website on your Mac

## Start it

1. Open **Terminal**.
2. Go to the project folder:

   ```
   cd /Volumes/Docs/Projects/meet-ukraine
   ```

3. Start the site:

   ```
   npm run dev
   ```

4. Open the address Terminal shows, usually:
   - English: http://localhost:4321/en/
   - Ukrainian: http://localhost:4321/uk/

Pages update by themselves when a file changes. Only this Mac can open these addresses. Drafts are visible here, but never on the published site.

## Stop it

Press **Control + C** in the Terminal window where it is running.

If it is running in the background, run this in the project folder:

```
npx astro dev stop
```

## See it as it will be published

This leaves out drafts:

```
npm run build
npm run preview
```

Open the address it shows, and press **Control + C** to stop.

## If something goes wrong

| Problem                                     | What to do                                                              |
| ------------------------------------------- | ----------------------------------------------------------------------- |
| `command not found: npm` or `node`          | Open a new Terminal window. If it still fails, run `nvm install 26`.    |
| `no such file or directory` after `cd`      | Check that the `Docs` disk is connected.                                |
| `astro: command not found`                  | Run `npm ci` in the project folder, then try again.                     |
| It says the site is already running         | Open the address it shows, or run `npx astro dev stop` and start again. |
| Errors after downloading the latest changes | Run `npm ci`, then start again.                                         |
| The build stops with a content error        | Read the lines under the error. They name the file and what is missing. |
