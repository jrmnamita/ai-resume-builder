import { TextField } from "../common/Field";
import { SectionCard } from "../common/SectionCard";
import type { ResumeData } from "../../types/resume";

interface Props {
  data: ResumeData;
  errors: Record<string, string>;
  setField: <K extends keyof ResumeData>(key: K, value: ResumeData[K]) => void;
}

export function PersonalInfoSection({ data, errors, setField }: Props) {
  return (
    <SectionCard step={1} title="Personal Information" subtitle="How recruiters can reach you">
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          id="fullName"
          label="Full Name"
          required
          value={data.fullName}
          onChange={(v) => setField("fullName", v)}
          placeholder="e.g. Jarmon Amita"
          error={errors.fullName}
        />
        <TextField
          id="professionalTitle"
          label="Professional Title"
          required
          value={data.professionalTitle}
          onChange={(v) => setField("professionalTitle", v)}
          placeholder="e.g. IT Expert"
          error={errors.professionalTitle}
          hint="The role you're applying for"
        />
        <TextField
          id="email"
          label="Email"
          type="email"
          value={data.email}
          onChange={(v) => setField("email", v)}
          placeholder="e.g. jarmon.amita@email.com"
          error={errors.email}
        />
        <TextField
          id="phone"
          label="Phone"
          type="tel"
          value={data.phone}
          onChange={(v) => setField("phone", v)}
          placeholder="e.g. +63 917 123 4567"
        />
        <TextField
          id="location"
          label="Location"
          value={data.location}
          onChange={(v) => setField("location", v)}
          placeholder="e.g. Manila, Philippines"
        />
        <TextField
          id="linkedin"
          label="LinkedIn"
          value={data.linkedin}
          onChange={(v) => setField("linkedin", v)}
          placeholder="e.g. linkedin.com/in/jarmonamita"
        />
        <TextField
          id="portfolio"
          label="Portfolio / Website"
          value={data.portfolio}
          onChange={(v) => setField("portfolio", v)}
          placeholder="e.g. jrmn.dev"
        />
      </div>
    </SectionCard>
  );
}
