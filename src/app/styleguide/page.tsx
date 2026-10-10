import { notFound } from "next/navigation";
import { Inbox } from "lucide-react";
import Badge from "@/components/ui/Badge";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Chip from "@/components/ui/Chip";
import Container from "@/components/ui/Container";
import EmptyState from "@/components/ui/EmptyState";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import { Skeleton, SkeletonCard, SkeletonText } from "@/components/ui/Skeleton";

export const metadata = { title: "Style guide", robots: { index: false } };

// In production next.config.ts rewrites this URL to a real 404; the notFound()
// call below is only a second safety net.

const swatches = [
  ["primary", "bg-primary"],
  ["primary-hover", "bg-primary-hover"],
  ["primary-light", "bg-primary-light"],
  ["secondary", "bg-secondary"],
  ["secondary-light", "bg-secondary-light"],
  ["accent", "bg-accent"],
  ["accent-strong", "bg-accent-strong"],
  ["success", "bg-success"],
  ["warning", "bg-warning"],
  ["error", "bg-error"],
];

// Developer reference for the shared components and tokens. Not available in
// production builds.
export default function StyleGuidePage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main>
      <PageHero
        eyebrow="Design system"
        title="Style guide"
        description="Colors, type and shared components used across the site."
      >
        <Button variant="light" href="#buttons">
          Buttons
        </Button>
        <Button variant="outline-light" href="#type">
          Type
        </Button>
      </PageHero>

      <Container className="space-y-16 py-16">
        <section>
          <SectionHeading align="left" eyebrow="Tokens" title="Colors" />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {swatches.map(([name, cls]) => (
              <div key={name}>
                <div className={`h-16 rounded-lg ${cls}`} />
                <p className="mt-2 text-xs text-muted">{name}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="type">
          <SectionHeading align="left" eyebrow="Tokens" title="Headings" />
          <div className="mt-8 space-y-4">
            <p className="heading-display">Display heading</p>
            <p className="heading-1">Heading 1</p>
            <p className="heading-2">Heading 2</p>
            <p className="heading-3">Heading 3</p>
            <p className="heading-4">Heading 4</p>
            <p className="text-body">Body text uses the body color.</p>
            <p className="text-muted">Muted text for secondary details.</p>
            <p className="text-subtle">Subtle text for hints and captions.</p>
          </div>
        </section>

        <section id="buttons">
          <SectionHeading align="left" eyebrow="Components" title="Buttons" />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button size="sm">Small</Button>
            <Button size="lg">Large</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="on-dark mt-6 flex flex-wrap gap-3 rounded-xl bg-secondary p-6 text-white">
            <Button variant="light">Light</Button>
            <Button variant="outline-light">Outline light</Button>
          </div>
        </section>

        <section>
          <SectionHeading align="left" eyebrow="Components" title="Badges and chips" />
          <div className="mt-8 flex flex-wrap gap-2">
            <Badge>Neutral</Badge>
            <Badge variant="primary">Upcoming</Badge>
            <Badge variant="accent">Accent</Badge>
            <Badge variant="success">New</Badge>
            <Badge variant="warning">Closing soon</Badge>
            <Badge variant="danger">Closed</Badge>
            <span className="on-dark rounded-lg bg-secondary p-2">
              <Badge variant="on-dark">On dark</Badge>
            </span>
          </div>
          <div className="mt-6 flex flex-wrap gap-2">
            <Chip selected>Selected</Chip>
            <Chip>Internship</Chip>
            <Chip>Remote</Chip>
          </div>
        </section>

        <section>
          <SectionHeading align="left" eyebrow="Components" title="Cards" />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <Card>
              <h3 className="heading-4">Default</h3>
              <p className="mt-2 text-body">A plain card.</p>
            </Card>
            <Card interactive>
              <h3 className="heading-4">Interactive</h3>
              <p className="mt-2 text-body">Lifts on hover.</p>
            </Card>
            <div className="rounded-xl bg-secondary p-4">
              <Card variant="glass">
                <h3 className="heading-4">Glass</h3>
                <p className="mt-2 text-[var(--text-on-dark)]">For dark sections.</p>
              </Card>
            </div>
          </div>
        </section>

        <section>
          <SectionHeading align="left" eyebrow="Components" title="Loading and empty" />
          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <SkeletonCard />
            <div className="space-y-3">
              <Skeleton className="h-8 w-1/2" />
              <SkeletonText lines={4} />
            </div>
            <EmptyState
              icon={<Inbox size={24} />}
              title="No jobs match"
              description="Try removing a filter."
              action={<Button variant="outline" size="sm">Clear filters</Button>}
            />
          </div>
        </section>
      </Container>
    </main>
  );
}
