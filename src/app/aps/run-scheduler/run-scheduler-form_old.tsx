"use client";

import FormBuilder from "@/components/form-builder";
import { api, aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import React, { useState } from "react";
import { toast } from "react-toastify";

type Props = {};

const RunSchedulerFormWithApsCore = (props: Props) => {
  const [passesFile, setPassesFile] = useState<File | null>(null);
  const [oppFile, setOppFile] = useState<File | null>(null);
  const [horizonStart, setHorizonStart] = useState<string>();
  const [horizonEnd, setHorizonEnd] = useState<string>();
  const [loading, setLoading] = useState(false);

  const onFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    set: (file: File) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) set(file);
  };

  const onSubmit = async () => {
    setLoading(true);
    if (!oppFile || !passesFile || !horizonEnd || !horizonStart) return;
    setLoading(true);
    const formData = new FormData();
    formData.append("gs_passes", passesFile);
    formData.append("opportunities", oppFile);
    formData.append("horizon_start", String(horizonStart));
    formData.append("horizon_end", String(horizonEnd));

    const promise = aps_api
      .post(ENDPOINT.runScheduler, formData)
      .finally(() => setLoading(false));
    toast.promise(promise, {
      success: "🎉 Successfully created Scheduler Run.",
      error: "Something went wrong",
      pending: "⏳ Running...",
    });
  };
  return (
    <FormBuilder
      isSubmitting={loading}
      onSubmit={onSubmit}
      disableSubmission={
        !passesFile || !oppFile || !horizonEnd || !horizonStart
      }
      config={[
        {
          label: "Horizon Start",
          control: "input",
          className: "w-full",
          required: true,
          onChange: (e) => setHorizonStart(e.target.value),
        },
        {
          label: "Horizon End",
          control: "input",
          className: "w-full",
          required: true,
          onChange: (e) => setHorizonEnd(e.target.value),
        },
        {
          label: "Opportunity",
          control: "input",
          type: "file",
          accept: ".csv",
          className: "w-full",
          required: true,
          onChange: (e) => onFileChange(e, setOppFile),
        },
        {
          label: "Passes",
          control: "input",
          type: "file",
          accept: ".csv",
          className: "w-full",
          required: true,
          onChange: (e) => onFileChange(e, setPassesFile),
        },
      ]}
    />
  );
};

export default RunSchedulerFormWithApsCore;
