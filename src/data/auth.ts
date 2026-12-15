// Demo data for the auth gallery section (src/components): the copy, lists and numbers its variants show.
import { fakeList } from "~/lib/fake.ts";

// multi-step sign-up
export const steps = ["Account", "Workspace", "Invite"];

// one-time code
export const slots = [0, 1, 2, 3, 4, 5];

// identifier-first: domains that sign in through their identity provider
export const ssoDomains: Record<string, string> = {
  "northwind.com": "Okta",
  "globex.io": "Microsoft Entra ID",
};

// last used: the providers on offer, by id
export const providers = [
  { id: "google", label: "Google", mark: "G" },
  { id: "microsoft", label: "Microsoft", mark: "M" },
  { id: "email", label: "Email", mark: "@" },
  { id: "sso", label: "SAML SSO", mark: "" },
];
export const lastProvider = "email";

// two-step: the second-factor methods and what each code looks like
export const factors = [
  {
    id: "app",
    label: "Authenticator app",
    icon: "app",
    hint: "Enter the 6-digit code from your authenticator app.",
    placeholder: "123 456",
    pattern: "^\\d{6}$",
  },
  {
    id: "sms",
    label: "Text message",
    icon: "sms",
    hint: "We texted a 6-digit code to the number ending in 42.",
    placeholder: "123 456",
    pattern: "^\\d{6}$",
  },
  {
    id: "backup",
    label: "Backup code",
    icon: "backup",
    hint: "Each 8-character backup code works once.",
    placeholder: "ABCD-1234",
    pattern: "^[A-Z0-9]{4}-?[A-Z0-9]{4}$",
  },
];

// reset: password rules, checked live
export const pwRules = [
  { id: "len", label: "At least 8 characters", re: ".{8,}" },
  { id: "num", label: "One number", re: "\\d" },
  { id: "upper", label: "One capital letter", re: "[A-Z]" },
];

// account chooser
export const savedAccounts = fakeList(57, 3, (f, i) => {
  const first = f.person.firstName();
  const last = f.person.lastName();
  return {
    id: "u" + i,
    name: first + " " + last,
    email:
      (first + "." + last).toLowerCase() +
      ["@northwind.com", "@gmail.com", "@globex.io"][i],
  };
});

// invite
export const invite = {
  from: "Maya Chen",
  workspace: "Northwind",
  email: "sam@northwind.com",
  members: 24,
};

// phone sign-in: dial codes and the national number length each expects
export const countries = [
  { id: "US", dial: "+1", digits: 10, sample: "(555) 010-0123" },
  { id: "GB", dial: "+44", digits: 10, sample: "7700 900123" },
  { id: "KE", dial: "+254", digits: 9, sample: "712 345678" },
  { id: "DE", dial: "+49", digits: 11, sample: "1512 3456789" },
];
export const RESEND_S = 30;

// QR sign-in
export const QR_SIZE = 21;
export const QR_TTL = 30;
export const qrSteps = [
  "Open Acme on your phone",
  "Tap Settings, then Linked devices",
  "Point your phone at this code",
];

// errors: the demo's right password and the attempts before a lockout
export const DEMO_PASSWORD = "Correct-horse-1";
export const MAX_TRIES = 3;
export const LOCK_S = 30;

// OAuth consent: what the app asks for; required scopes can't be unticked
export const consentApp = {
  name: "Quill",
  by: "Quill Labs",
  site: "quill.app",
};
export const scopes = [
  { id: "profile", label: "See your name and email", required: true },
  { id: "read", label: "Read your projects and tasks", required: true },
  { id: "write", label: "Create and edit tasks", required: false },
  { id: "notify", label: "Send you notifications", required: false },
];
