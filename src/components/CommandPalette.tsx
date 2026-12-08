import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { email, navLinks, resumeUrl, socialLinks } from "../content/site";

const shortcut = /Mac|iPhone|iPad/.test(navigator.platform) ? "⌘K" : "Ctrl K";

const copyEmail = async () => {
  try {
    await navigator.clipboard.writeText(email);
    return `Copied ${email}`;
  } catch {
    return `Could not copy. My email is ${email}`;
  }
};

const openTab = (url: string) => {
  window.open(url, "_blank", "noopener,noreferrer");
};

interface Command {
  label: string;
  run: () => unknown;
}

const commands: Command[] = [
  ...navLinks.map(({ id, title }) => ({
    label: `Go to ${title}`,
    run: () => document.getElementById(id)?.scrollIntoView(),
  })),
  { label: "Copy email address", run: copyEmail },
  { label: "Open résumé (resume, CV)", run: () => openTab(resumeUrl) },
  ...socialLinks.map(({ name, link }) => ({ label: `Open ${name}`, run: () => openTab(link) })),
];

const CommandPalette = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);
  const [message, setMessage] = useState("");

  const matches = commands.filter(({ label }) =>
    label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const search = useCallback((text: string) => {
    setQuery(text);
    setSelected(0);
    setMessage("");
  }, []);

  const open = useCallback(() => {
    search("");
    dialogRef.current?.showModal();
  }, [search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) dialogRef.current?.close();
        else open();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const run = async (command?: Command) => {
    if (!command) return;
    // Stay open to confirm the copy.
    if (command.run === copyEmail) {
      setMessage(await copyEmail());
      return;
    }
    // Close first: closing returns focus, which could undo the scroll.
    dialogRef.current?.close();
    command.run();
  };

  const onKeyDown = (e: ReactKeyboardEvent) => {
    const step = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    if (step && matches.length) {
      e.preventDefault();
      setSelected((selected + step + matches.length) % matches.length);
    } else if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      run(matches[selected]);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label="Open command palette"
        className="hidden sm:block rounded border border-slate-500 px-2 py-1 text-sm text-secondary hover:text-white"
      >
        {shortcut}
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Command palette"
        onClick={(e) => e.target === dialogRef.current && dialogRef.current?.close()}
        className="mx-auto mt-[15vh] w-[90vw] max-w-lg rounded-xl border border-slate-500 bg-[#1d1836] text-white-100 backdrop:bg-black/60"
      >
        <div className="p-3">
          <input
            autoFocus
            role="combobox"
            aria-expanded="true"
            aria-controls="command-list"
            aria-activedescendant={matches.length ? `command-${selected}` : undefined}
            aria-label="Search commands"
            placeholder="Type a command..."
            value={query}
            onChange={(e) => search(e.target.value)}
            onKeyDown={onKeyDown}
            className="w-full rounded-lg bg-black-500 p-3 text-white placeholder:text-secondary"
          />
          <ul
            id="command-list"
            role="listbox"
            aria-label="Commands"
            className="mt-2 max-h-[45vh] overflow-y-auto list-none"
          >
            {matches.map((command, index) => (
              <li
                key={command.label}
                id={`command-${index}`}
                role="option"
                aria-selected={index === selected}
                onMouseMove={() => setSelected(index)}
                onClick={() => run(command)}
                className={`cursor-pointer rounded-lg px-3 py-2 ${index === selected ? "bg-blue-800 text-white" : ""}`}
              >
                {command.label}
              </li>
            ))}
          </ul>
          <p role="status" className="px-3 pt-2 text-sm text-secondary">
            {message ||
              (matches.length ? "↑ ↓ to move, Enter to run, Esc to close" : "No matching commands")}
          </p>
        </div>
      </dialog>
    </>
  );
};

export default CommandPalette;
