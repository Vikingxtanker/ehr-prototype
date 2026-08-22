"use client";

import Link from "next/link";

import {
  ArrowRight,
  BedDouble,
  ClipboardPlus,
  HeartPulse,
  UserPlus,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { AmbientCard, SurfaceCard } from "@/components/ui/ambient-card";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";

import { PatientTable } from "@/components/patients/patient-table";

import { usePatients } from "@/hooks/use-patients";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const patients = usePatients();

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 17 ? "Good Afternoon" : "Good Evening";

  const ipdPatients = patients.filter((patient) => patient.admission !== null);

  const criticalPatients = ipdPatients.filter(
    (patient) => patient.admission?.status === "critical",
  );

  const admittedToday = ipdPatients.filter((patient) => {
    const today = new Date().toISOString().slice(0, 10);

    return patient.admission?.admittedAt === today;
  });

  const recentPatients = [...patients]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 5);

  const stats: Array<{
    title: string;
    value: number;
    icon: typeof BedDouble;
    glow: "burgundy" | "red" | "blue" | "green";
    iconColor: string;
  }> = [
    {
      title: "Admitted (IPD)",
      value: ipdPatients.length,
      icon: BedDouble,
      glow: "burgundy",
      iconColor: "text-[#87565b]",
    },
    {
      title: "Critical",
      value: criticalPatients.length,
      icon: HeartPulse,
      glow: "red",
      iconColor: "text-[#d84a4a]",
    },
    {
      title: "Admitted Today",
      value: admittedToday.length,
      icon: UserPlus,
      glow: "blue",
      iconColor: "text-[#4f7fd9]",
    },
    {
      title: "Total Registered",
      value: patients.length,
      icon: Users,
      glow: "green",
      iconColor: "text-[#2f9e63]",
    },
  ];

  const quickActions: Array<{
    title: string;
    description: string;
    icon: typeof UserPlus;
    href: string;
    glow: "rose" | "blue-action" | "purple";
    iconColor: string;
  }> = [
    {
      title: "Register Patient",
      description: "Add a new patient via the registration flow",
      icon: UserPlus,
      href: "/patients/new",
      glow: "rose",
      iconColor: "text-[#87565b]",
    },
    {
      title: "My Patients",
      description: "View the current IPD roster",
      icon: BedDouble,
      href: "/patients",
      glow: "blue-action",
      iconColor: "text-[#4f7fd9]",
    },
    {
      title: "Patient Records",
      description: "Open a registered patient's record",
      icon: ClipboardPlus,
      href: "/patients",
      glow: "purple",
      iconColor: "text-[#8b5cf6]",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-[#2b2221]">{greeting}</h1>

          <p className="mt-1 text-sm text-[#7d7372]">
            Here&apos;s an overview of today&apos;s in-patient activity.
          </p>
        </div>

        <Button
          variant="ghost"
          size="xl"
          className="liquid-glass rounded-2xl font-semibold text-[#4C1711] hover:bg-transparent"
          asChild
        >
          <Link href="/patients/new">
            <UserPlus />

            Register New Patient
          </Link>
        </Button>
      </div>

      {/* KPI cards */}
      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <AmbientCard key={item.title} glow={item.glow} className="p-6">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-[#7d7372]">
                  {item.title}
                </p>

                <Icon className={cn("h-5 w-5", item.iconColor)} />
              </div>

              <h2 className="mt-4 text-4xl font-bold tracking-tight text-[#2b2221]">
                {item.value}
              </h2>
            </AmbientCard>
          );
        })}
      </div>

      {/* Quick Actions */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-[#2b2221]">
            Quick Actions
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;

            return (
              <Link key={action.title} href={action.href}>
                <AmbientCard
                  glow={action.glow}
                  className="group p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/65 hover:bg-white/52 hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.7),inset_0_0_0_1px_rgba(76,23,17,0.02),0_18px_40px_rgba(76,23,17,0.06)]"
                >
                  <Icon className={cn("h-8 w-8 shrink-0", action.iconColor)} />

                  <div className="mt-3 min-w-0">
                    <h3 className="font-semibold text-[#2b2221]">
                      {action.title}
                    </h3>

                    <p className="mt-0.5 text-sm text-[#7d7372]">
                      {action.description}
                    </p>
                  </div>

                  <ArrowRight className="mt-3 h-4 w-4 text-[#c79da1] transition-transform group-hover:translate-x-1" />
                </AmbientCard>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Recent Patients */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-[#2b2221]">
              Recent Patients
            </h2>

            <p className="text-sm text-[#7d7372]">
              Recently registered and admitted patients
            </p>
          </div>

          <Button
            variant="ghost"
            className="liquid-glass rounded-2xl font-medium text-[#4C1711] hover:bg-transparent"
            asChild
          >
            <Link href="/patients">
              View All

              <ArrowRight />
            </Link>
          </Button>
        </div>

        <SurfaceCard className="overflow-hidden">
          {recentPatients.length > 0 ? (
            <PatientTable patients={recentPatients} />
          ) : (
            <Empty className="min-h-72">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <Users />
                </EmptyMedia>

                <EmptyTitle>No patients registered yet</EmptyTitle>
              </EmptyHeader>

              <EmptyContent>
                <EmptyDescription>
                  Register your first patient to start building the IPD
                  roster. Patient data is stored in memory for this session.
                </EmptyDescription>
              </EmptyContent>

              <Button
                variant="ghost"
                size="xl"
                className="liquid-glass rounded-2xl font-semibold text-[#4C1711] hover:bg-transparent"
                asChild
              >
                <Link href="/patients/new">
                  <UserPlus />

                  Register New Patient
                </Link>
              </Button>
            </Empty>
          )}
        </SurfaceCard>
      </section>
    </div>
  );
}
