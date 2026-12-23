"use client";

import {
  BellIcon,
  BoldIcon,
  CalendarIcon,
  CheckCircle2Icon,
  ChevronLeftIcon,
  ChevronRightIcon,
  FileTextIcon,
  InboxIcon,
  ItalicIcon,
  MoonIcon,
  SearchIcon,
  SmileIcon,
  StarIcon,
  UnderlineIcon,
} from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { Sparkline } from "@/components/dither-kit/sparkline";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import {
  Attachment,
  AttachmentContent,
  AttachmentDescription,
  AttachmentMedia,
  AttachmentTitle,
} from "@/components/ui/attachment";
import {
  Avatar,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
} from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Bubble, BubbleContent } from "@/components/ui/bubble";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { Calendar } from "@/components/ui/calendar";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox";
import {
  Command,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Label } from "@/components/ui/label";
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageHeader,
} from "@/components/ui/message";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
} from "@/components/ui/pagination";
import { Progress } from "@/components/ui/progress";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { cn } from "@/lib/utils";

const CHIP_CLASSNAME =
  "flex items-center gap-2 justify-center bg-card p-3 px-border-md px-rounded-md [--pixel-size:4px]";

const SPARKLINE_DATA = [30, 45, 42, 60, 55, 70, 68, 80];

/* A pool of real (but inert) UI snippets. SHOWCASE_COLUMN_KEYS below picks
 * each one by key into one of the showcase columns next to the hero. Built
 * (and rendered) entirely in this client-only module — some of these, like
 * Combobox's render-prop list, pass functions as children, which can't cross
 * a Server->Client boundary, so the whole tree has to be constructed here
 * rather than in the (Server Component) page and passed down as props. Each
 * column renders its snippets more than once, so none of them take an id. */
interface FloatingTemplate {
  key: string;
  node: ReactNode;
}

// The calendar's day, fixed: the server renders the showcase, and "today"
// there (at build time) isn't the visitor's today, which would change it
// right after the page loads.
const SHOWCASE_DATE = new Date(2026, 11, 20);

const FLOATING_TEMPLATES: FloatingTemplate[] = [
  {
    key: "card",
    node: (
      <Card className="w-full text-left" size="sm">
        <CardHeader>
          <div className="flex items-center gap-2">
            <Avatar className="size-6">
              <AvatarFallback className="text-[10px]">px</AvatarFallback>
            </Avatar>
            <CardTitle className="text-xs">pixel/cnlibs</CardTitle>
          </div>
          <CardDescription className="text-xs">
            Pixel-cornered components
          </CardDescription>
        </CardHeader>
      </Card>
    ),
  },
  {
    key: "stat-card",
    node: (
      <Card className="w-full text-left" size="sm">
        <CardHeader>
          <CardDescription className="text-[10px]">
            Weekly active users
          </CardDescription>
          <CardTitle className="text-lg">12,480</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-12 w-full">
            <Sparkline color="blue" data={SPARKLINE_DATA} />
          </div>
        </CardContent>
      </Card>
    ),
  },
  {
    key: "table",
    node: (
      // In a narrow column (under 13em of 1rem x --ui-scale, so it follows
      // Size), the card and the cells pad their sides less, so both columns
      // fit at normal text size.
      <div className="@container w-full text-[calc(1rem*var(--ui-scale,1))]">
        <Card className="w-full text-left" size="sm">
          <CardHeader className="@max-[13em]:px-2">
            <CardTitle>Recent invoices</CardTitle>
          </CardHeader>
          <CardContent className="@max-[13em]:px-2">
            <Table className="@max-[13em]:[&_td]:px-2 @max-[13em]:[&_th]:px-2">
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>INV001</TableCell>
                  <TableCell className="text-right">$250.00</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>INV002</TableCell>
                  <TableCell className="text-right">$150.00</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    ),
  },
  {
    key: "empty",
    node: (
      <Empty className="w-full bg-card p-6">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <InboxIcon />
          </EmptyMedia>
          <EmptyTitle>No messages</EmptyTitle>
          <EmptyDescription>
            Start a conversation to see it here.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    ),
  },
  {
    key: "item",
    node: (
      <ItemGroup className="w-full">
        <Item className="bg-card" variant="outline">
          <ItemMedia variant="icon">
            <BellIcon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>New comment</ItemTitle>
            <ItemDescription>Someone replied to your post.</ItemDescription>
          </ItemContent>
        </Item>
      </ItemGroup>
    ),
  },
  {
    key: "alert",
    node: (
      <Alert className="w-full text-left">
        <CheckCircle2Icon />
        <AlertTitle>Tip</AlertTitle>
        <AlertDescription>
          Copy the code or install from the registry.
        </AlertDescription>
      </Alert>
    ),
  },
  {
    key: "calendar",
    node: (
      // Its cells shrink to fit a narrow column: seven of them and the
      // calendar's p-2 at most the chip's content width (100cqw).
      <div className="@container flex w-full justify-center bg-card p-3 px-border-md px-rounded-md [--pixel-size:4px] [&_[data-slot=calendar]]:[--cell-size:min(calc(--spacing(7)+max(0px,var(--px-size-override,0px)-2px*var(--ui-scale,1))*2),calc((100cqw-var(--spacing)*4)/7))]">
        <Calendar
          className="px-border-md px-rounded-md"
          defaultMonth={SHOWCASE_DATE}
          mode="single"
          selected={SHOWCASE_DATE}
          today={SHOWCASE_DATE}
        />
      </div>
    ),
  },
  {
    key: "form",
    node: (
      <Card className="w-full text-left" size="sm">
        <CardHeader>
          <CardTitle className="text-xs">Create account</CardTitle>
          <CardDescription className="text-xs">
            Start with your name and email.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <Field>
              <FieldLabel className="text-xs">Name</FieldLabel>
              <Input placeholder="Evil Rabbit" />
            </Field>
            <Field>
              <FieldLabel className="text-xs">Email</FieldLabel>
              <Input placeholder="you@example.com" type="email" />
            </Field>
          </FieldGroup>
        </CardContent>
      </Card>
    ),
  },
  {
    key: "tabs",
    node: (
      <Tabs className="w-full" defaultValue="account">
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="password">Password</TabsTrigger>
        </TabsList>
        <TabsContent className="text-muted-foreground text-xs" value="account">
          Make changes to your account here.
        </TabsContent>
        <TabsContent className="text-muted-foreground text-xs" value="password">
          Change your password here.
        </TabsContent>
      </Tabs>
    ),
  },
  {
    key: "command",
    node: (
      <Command className="w-full">
        <CommandInput placeholder="Type a command or search..." />
        <CommandList>
          <CommandGroup heading="Suggestions">
            <CommandItem>
              <CalendarIcon />
              Calendar
            </CommandItem>
            <CommandItem>
              <SmileIcon />
              Search Emoji
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    ),
  },
  {
    key: "combobox",
    node: (
      <Combobox items={["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"]}>
        <ComboboxInput
          className="w-full bg-card"
          placeholder="Select a framework"
        />
        <ComboboxContent>
          <ComboboxEmpty>No framework found.</ComboboxEmpty>
          <ComboboxList>
            {(item) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    ),
  },
  {
    key: "input-group",
    node: (
      <InputGroup className="w-full bg-card">
        <InputGroupAddon>
          <SearchIcon />
        </InputGroupAddon>
        <InputGroupInput placeholder="Search..." />
      </InputGroup>
    ),
  },
  {
    key: "attachment",
    node: (
      <Attachment className="w-full">
        <AttachmentMedia>
          <FileTextIcon />
        </AttachmentMedia>
        <AttachmentContent>
          <AttachmentTitle>invoice.pdf</AttachmentTitle>
          <AttachmentDescription>128 KB</AttachmentDescription>
        </AttachmentContent>
      </Attachment>
    ),
  },
  {
    key: "message",
    node: (
      <Message className="w-full">
        <MessageAvatar>
          <Avatar size="sm">
            <AvatarFallback>AI</AvatarFallback>
          </Avatar>
        </MessageAvatar>
        <MessageContent>
          <MessageHeader>Assistant</MessageHeader>
          <Bubble variant="secondary">
            <BubbleContent>
              Here's a summary of the pull request you asked for.
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    ),
  },
  {
    key: "badge",
    node: (
      <div className={CHIP_CLASSNAME}>
        <BellIcon className="size-4 text-muted-foreground" />
        <Label className="text-xs">Updates</Label>
        <Badge>New</Badge>
      </div>
    ),
  },
  {
    key: "kbd",
    node: (
      <div className={CHIP_CLASSNAME}>
        <Label className="text-xs">Search</Label>
        <KbdGroup>
          <Kbd>Ctrl</Kbd>
          <Kbd>K</Kbd>
        </KbdGroup>
      </div>
    ),
  },
  {
    key: "toggle",
    node: (
      <div className={CHIP_CLASSNAME}>
        <Toggle aria-label="Toggle favorite" defaultPressed size="sm">
          <StarIcon />
        </Toggle>
        <Label className="text-xs">Starred</Label>
      </div>
    ),
  },
  {
    key: "toggle-group",
    node: (
      <div className={CHIP_CLASSNAME}>
        <Label className="text-xs">Format</Label>
        <ToggleGroup aria-label="Text formatting" defaultValue={["bold"]}>
          <ToggleGroupItem aria-label="Toggle bold" value="bold">
            <BoldIcon />
          </ToggleGroupItem>
          <ToggleGroupItem aria-label="Toggle italic" value="italic">
            <ItalicIcon />
          </ToggleGroupItem>
          <ToggleGroupItem aria-label="Toggle underline" value="underline">
            <UnderlineIcon />
          </ToggleGroupItem>
        </ToggleGroup>
      </div>
    ),
  },
  {
    key: "button-group",
    node: (
      <div className={CHIP_CLASSNAME}>
        <Label className="text-xs">Actions</Label>
        <ButtonGroup>
          <Button aria-label="Search" size="icon-sm" variant="outline">
            <SearchIcon />
          </Button>
          <Button aria-label="Calendar" size="icon-sm" variant="outline">
            <CalendarIcon />
          </Button>
          <Button aria-label="Notifications" size="icon-sm" variant="outline">
            <BellIcon />
          </Button>
        </ButtonGroup>
      </div>
    ),
  },
  {
    key: "select",
    node: (
      <Select defaultValue="dark">
        <SelectTrigger className="w-full" size="sm">
          <SelectValue placeholder="Theme" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="dark">Dark</SelectItem>
          <SelectItem value="light">Light</SelectItem>
        </SelectContent>
      </Select>
    ),
  },
  {
    key: "switch",
    node: (
      <div className={CHIP_CLASSNAME}>
        <MoonIcon className="size-4 text-muted-foreground" />
        <Label className="text-xs">Dark mode</Label>
        <Switch defaultChecked size="sm" />
      </div>
    ),
  },
  {
    key: "checkbox",
    node: (
      <div className={CHIP_CLASSNAME}>
        <Checkbox defaultChecked />
        <Label className="text-xs">Accept terms</Label>
      </div>
    ),
  },
  {
    key: "progress",
    node: (
      <div className="flex w-full flex-col gap-2 bg-card p-3 px-border-md px-rounded-md [--pixel-size:4px]">
        <span className="text-muted-foreground text-sm">Deploying</span>
        <Progress value={72} />
      </div>
    ),
  },
  {
    key: "avatar-group",
    node: (
      <div className={CHIP_CLASSNAME}>
        <Label className="text-xs">Team</Label>
        <AvatarGroup>
          <Avatar size="sm">
            <AvatarFallback>EK</AvatarFallback>
          </Avatar>
          <Avatar size="sm">
            <AvatarFallback>SB</AvatarFallback>
          </Avatar>
          <AvatarGroupCount>+3</AvatarGroupCount>
        </AvatarGroup>
      </div>
    ),
  },
  {
    key: "input-otp",
    node: (
      <div className="flex w-full justify-center bg-card p-3 px-border-md px-rounded-md [--pixel-size:4px]">
        <InputOTP maxLength={6}>
          <InputOTPGroup>
            <InputOTPSlot index={0} />
            <InputOTPSlot index={1} />
            <InputOTPSlot index={2} />
          </InputOTPGroup>
          <InputOTPSeparator />
          <InputOTPGroup>
            <InputOTPSlot index={3} />
            <InputOTPSlot index={4} />
            <InputOTPSlot index={5} />
          </InputOTPGroup>
        </InputOTP>
      </div>
    ),
  },
  {
    key: "textarea",
    node: (
      <div className="flex w-full flex-col gap-1.5 bg-card p-3 px-border-md px-rounded-md [--pixel-size:4px]">
        <Label className="text-xs">Bio</Label>
        <Textarea
          className="min-h-16 text-xs"
          placeholder="Tell us about yourself"
        />
      </div>
    ),
  },
  {
    key: "spinner",
    node: (
      <div className={cn(CHIP_CLASSNAME, "text-muted-foreground text-xs")}>
        <Spinner />
        Loading
      </div>
    ),
  },
  {
    key: "slider",
    node: (
      <div className="flex w-full items-center bg-card p-3 px-border-md px-rounded-md [--pixel-size:4px]">
        <Slider className="w-full" defaultValue={[40]} />
      </div>
    ),
  },
  {
    key: "radio-group",
    node: (
      <RadioGroup
        className="w-full gap-2 bg-card p-3 px-border-md px-rounded-md [--pixel-size:4px]"
        defaultValue="dark"
      >
        <div className="flex items-center gap-2">
          <RadioGroupItem value="light" />
          <Label className="text-xs">Light</Label>
        </div>
        <div className="flex items-center gap-2">
          <RadioGroupItem value="dark" />
          <Label className="text-xs">Dark</Label>
        </div>
      </RadioGroup>
    ),
  },
  {
    key: "breadcrumb",
    node: (
      <div className="w-full bg-card p-3 px-border-md px-rounded-md [--pixel-size:4px]">
        <Breadcrumb>
          <BreadcrumbList className="text-xs">
            <BreadcrumbItem>
              <BreadcrumbLink>Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink>Docs</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Button</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    ),
  },
  {
    key: "pagination",
    node: (
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationLink aria-label="Previous" size="icon-sm">
              <ChevronLeftIcon className="size-4" />
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink isActive size="icon-sm">
              1
            </PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink size="icon-sm">2</PaginationLink>
          </PaginationItem>
          <PaginationItem>
            <PaginationLink aria-label="Next" size="icon-sm">
              <ChevronRightIcon className="size-4" />
            </PaginationLink>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    ),
  },
];

const FLOATING_TEMPLATE_BY_KEY = new Map(
  FLOATING_TEMPLATES.map((template) => [template.key, template])
);

function getFloatingTemplate(key: string): FloatingTemplate {
  const template = FLOATING_TEMPLATE_BY_KEY.get(key);
  if (!template) {
    throw new Error(`unreachable: missing floating template "${key}"`);
  }
  return template;
}

/* The three columns, left (nearest the hero) to right. The third only shows
 * where there's room for it. */
const SHOWCASE_COLUMN_KEYS: string[][] = [
  [
    "stat-card",
    "switch",
    "breadcrumb",
    "select",
    "checkbox",
    "badge",
    "progress",
    "input-otp",
    "calendar",
    "tabs",
  ],
  [
    "card",
    "button-group",
    "message",
    "pagination",
    "toggle",
    "kbd",
    "form",
    "spinner",
    "empty",
    "textarea",
  ],
  [
    "table",
    "radio-group",
    "slider",
    "attachment",
    "input-group",
    "avatar-group",
    "alert",
    "combobox",
    "item",
    "toggle-group",
    "command",
  ],
];

const SHOWCASE_COLUMNS = SHOWCASE_COLUMN_KEYS.map((keys) =>
  keys.map((key) => getFloatingTemplate(key))
);

// By the showcase's own width: a column only shows where it fits whole.
// Columns are 10.5rem to 17.5rem wide (times --ui-scale), centered in the
// showcase, so a wide window doesn't stretch the components.
const COLUMN_VISIBILITY = ["flex", "flex", "hidden @min-[680px]:flex"];

/** Each column's direction (1 drifts up, -1 down), speed in px/s and how far
 * its track starts shifted up, in rem times --ui-scale, so the columns never
 * line up. The server draws that shift, so the first paint already has it
 * and the drift carries on from it; multiples of 2.5rem are whole pixels at
 * every Size. */
const COLUMN_MOTION = [
  { direction: 1, speed: 22, startRem: 10 },
  { direction: -1, speed: 16, startRem: 37.5 },
  { direction: 1, speed: 19, startRem: 25 },
] as const;

// After a background tab or a long frame, carry on instead of jumping ahead.
const MAX_FRAME_SECONDS = 0.1;
// The server sends one copy of each column (it covers the first view after
// the start shift on any usual screen, and the snippets are heavy HTML); the
// client adds the rest as soon as it has measured.
const SERVER_COPIES = 1;
const MIN_COPIES = 2;

interface DriftingColumn {
  column: HTMLElement;
  direction: number;
  /** One copy's height plus the gap after it. */
  loop: number;
  /** How far into the loop, in px; -1 until measured. */
  position: number;
  /** The offset last drawn, rounded to whole device pixels. */
  shown: number;
  speed: number;
  track: HTMLElement | null;
}

/** One copy's height plus the gap after it, in whole px, so the offsets drawn
 * stay whole too. */
function loopLength(track: HTMLElement): number {
  const [first, second] = track.children;
  if (!(first instanceof HTMLElement)) {
    return 0;
  }
  if (second instanceof HTMLElement) {
    return second.offsetTop - first.offsetTop;
  }
  return Math.round(
    first.getBoundingClientRect().height +
      Number.parseFloat(getComputedStyle(track).rowGap)
  );
}

/** How far up the server drew a track (its start shift), in px. */
function drawnShift(track: HTMLElement): number {
  const { transform } = getComputedStyle(track);
  return transform === "none" ? 0 : -new DOMMatrixReadOnly(transform).m42;
}

/** Measures a column's loop (and, the first time, picks up where the server
 * drew it), redraws it, and returns how many copies keep it covered. */
function measureColumn(item: DriftingColumn, step: number): number {
  if (!item.track) {
    return MIN_COPIES;
  }
  item.loop = loopLength(item.track);
  if (item.position < 0) {
    // Carry on from where the server drew the track. A column that drifts
    // down draws its position a loop up (drawColumn).
    const shift = drawnShift(item.track);
    item.position = item.direction > 0 ? shift : item.loop - shift;
  }
  item.position %= item.loop || 1;
  item.shown = Number.NaN;
  drawColumn(item, step);
  return item.loop > 0
    ? Math.ceil(item.column.clientHeight / item.loop) + 1
    : MIN_COPIES;
}

function drawColumn(item: DriftingColumn, step: number) {
  if (!item.track || item.loop <= 0) {
    return;
  }
  // Whole device pixels only: a pixel shape at a fractional offset blurs.
  const snapped = Math.floor(item.position / step) * step;
  if (snapped === item.shown) {
    return;
  }
  item.shown = snapped;
  const offset = item.direction > 0 ? -snapped : snapped - item.loop;
  item.track.style.transform = `translateY(${offset}px)`;
}

/**
 * Scrolls each column's track smoothly, one device pixel at a time (so the
 * pixel shapes stay crisp). Nothing moves for readers who prefer reduced
 * motion. Returns how many copies of its snippets each column needs to stay
 * covered through a loop.
 */
function useDrift(rootRef: React.RefObject<HTMLDivElement | null>): number {
  const [copies, setCopies] = useState(SERVER_COPIES);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) {
      return;
    }
    const columns: DriftingColumn[] = [
      ...root.querySelectorAll<HTMLElement>("[data-showcase-column]"),
    ].map((column, index) => {
      const { direction, speed } = COLUMN_MOTION[index] ?? COLUMN_MOTION[0];
      return {
        column,
        direction,
        loop: 0,
        position: -1,
        shown: Number.NaN,
        speed,
        track: column.firstElementChild as HTMLElement | null,
      };
    });
    let step = 1;

    const measure = () => {
      step = 1 / (window.devicePixelRatio || 1);
      let needed = MIN_COPIES;
      for (const item of columns) {
        needed = Math.max(needed, measureColumn(item, step));
      }
      setCopies(needed);
    };

    const resize = new ResizeObserver(measure);
    resize.observe(root);
    for (const item of columns) {
      const firstCopy = item.track?.firstElementChild;
      if (firstCopy) {
        resize.observe(firstCopy);
      }
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let last = 0;
    const tick = (now: number) => {
      const seconds = last
        ? Math.min((now - last) / 1000, MAX_FRAME_SECONDS)
        : 0;
      last = now;
      for (const item of columns) {
        if (item.loop > 0) {
          item.position = (item.position + item.speed * seconds) % item.loop;
        }
        drawColumn(item, step);
      }
      frame = requestAnimationFrame(tick);
    };
    const start = () => {
      cancelAnimationFrame(frame);
      last = 0;
      if (!reducedMotion.matches) {
        frame = requestAnimationFrame(tick);
      }
    };
    measure();
    start();
    reducedMotion.addEventListener("change", start);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      reducedMotion.removeEventListener("change", start);
    };
  }, [rootRef]);

  return copies;
}

/** Purely decorative: real components, but `inert`, so nothing in them can
 * be focused, clicked, hovered or read by a screen reader, whatever a
 * component does with its own tabindex as it re-renders, and no popup can
 * open (a popup renders outside the showcase, where it would be reachable).
 * Rendered on the server, so it's there in the first paint; nothing in it
 * may depend on the time or the visitor (the calendar has a fixed date), or
 * hydration would change it. Its links have no `href` (nothing to crawl),
 * and `data-nosnippet` keeps its text out of search results' snippets. */
export function HomeShowcase() {
  const rootRef = useRef<HTMLDivElement>(null);
  const copies = useDrift(rootRef);

  return (
    <div
      aria-hidden="true"
      className="@container relative flex min-h-0 min-w-0 flex-1 select-none justify-center gap-6 overflow-clip pe-6"
      data-nosnippet
      inert
      ref={rootRef}
    >
      {/* overflow: clip (not hidden) cuts the tracks without making a scroll
          container, so a demo that scrolls an item into view (Command) can't
          scroll the showcase or the page. */}
      {SHOWCASE_COLUMNS.map((column, columnIndex) => (
        <div
          className={cn(
            "relative h-full min-w-[calc(10.5rem*var(--ui-scale,1))] max-w-[calc(17.5rem*var(--ui-scale,1))] flex-1",
            COLUMN_VISIBILITY[columnIndex]
          )}
          data-showcase-column
          key={SHOWCASE_COLUMN_KEYS[columnIndex]?.join("-")}
        >
          <div
            className="absolute inset-x-0 top-0 flex flex-col gap-6 will-change-transform"
            style={{
              transform: `translateY(calc(${-(COLUMN_MOTION[columnIndex] ?? COLUMN_MOTION[0]).startRem}rem * var(--ui-scale, 1)))`,
            }}
          >
            {Array.from({ length: copies }, (_, copy) => (
              <div
                className="flex flex-col gap-6"
                // biome-ignore lint/suspicious/noArrayIndexKey: the copies are identical and never reorder.
                key={copy}
              >
                {column.map((template) => (
                  <div className="min-w-0" key={template.key}>
                    {template.node}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
