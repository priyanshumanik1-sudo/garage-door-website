import { Check } from "lucide-react";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import type { DoorCategory, DoorStyle } from "@/data/site";

interface QuoteState {
  openQuote: (door?: DoorStyle) => void;
}

const QuoteContext = createContext<QuoteState | null>(null);

export function useQuote() {
  const value = useContext(QuoteContext);
  if (!value) throw new Error("useQuote must be used inside QuoteProvider");
  return value;
}

const doorTypes: DoorCategory[] = ["Residential", "Commercial", "Custom"];

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [door, setDoor] = useState<DoorStyle | undefined>(undefined);
  const [sentTo, setSentTo] = useState<string | null>(null);

  const openQuote = useCallback((nextDoor?: DoorStyle) => {
    setDoor(nextDoor);
    setSentTo(null);
    setOpen(true);
  }, []);
  const value = useMemo(() => ({ openQuote }), [openQuote]);

  // Demo form by the owner's choice: it confirms, and sends or stores nothing.
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = new FormData(event.currentTarget).get("name");
    setSentTo(typeof name === "string" ? name.trim() : "");
  };

  return (
    <QuoteContext.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92svh] overflow-y-auto border-t-4 border-t-primary p-7 sm:max-w-xl sm:p-10">
          {sentTo === null ? (
            <>
              <DialogHeader className="text-left">
                <DialogTitle className="font-serif text-4xl font-normal">
                  Request a quote
                </DialogTitle>
                <DialogDescription className="text-base">
                  Tell us about your door and how to reach you.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="mt-2 grid gap-5 sm:grid-cols-2">
                <Field id="quote-name" label="Full name">
                  <Input
                    id="quote-name"
                    name="name"
                    autoComplete="name"
                    required
                    maxLength={100}
                    pattern=".*\S.*"
                    title="Enter your name"
                    className="h-12"
                  />
                </Field>
                <Field id="quote-phone" label="Phone (optional)">
                  <Input
                    id="quote-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    maxLength={30}
                    className="h-12"
                  />
                </Field>
                <Field id="quote-email" label="Email">
                  <Input
                    id="quote-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    maxLength={255}
                    className="h-12"
                  />
                </Field>
                <Field id="quote-type" label="Door type">
                  <Select name="type" defaultValue={door?.category ?? "Residential"}>
                    <SelectTrigger id="quote-type" className="h-12">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {doorTypes.map((type) => (
                        <SelectItem key={type} value={type}>
                          {type}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <div className="grid gap-2 sm:col-span-2">
                  <Label htmlFor="quote-message">About your project (optional)</Label>
                  <Textarea
                    id="quote-message"
                    name="message"
                    rows={3}
                    maxLength={1000}
                    defaultValue={door ? `I'm interested in the ${door.name} door.` : ""}
                  />
                </div>
                <Button type="submit" variant="brand" size="xl" className="sm:col-span-2">
                  Send request
                </Button>
              </form>
            </>
          ) : (
            <div className="flex flex-col items-start py-4" role="status">
              <span className="flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <Check className="size-7" aria-hidden="true" />
              </span>
              <DialogTitle className="mt-6 font-serif text-4xl font-normal leading-tight">
                Thank you, {sentTo}.
              </DialogTitle>
              <DialogDescription className="mt-3 text-base">
                Your quote form is complete. This is a demonstration form, so your details were not
                sent or saved.
              </DialogDescription>
              <Button variant="brand" size="xl" className="mt-8" onClick={() => setOpen(false)}>
                Back to the site
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </QuoteContext.Provider>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="grid content-start gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}
