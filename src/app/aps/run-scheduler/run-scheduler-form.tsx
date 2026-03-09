"use client";

import FormBuilder from "@/components/form-builder";
import { api, aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import React, { useState } from "react";
import { toast } from "react-toastify";

type Props = {};

const RunSchedulerForm = (props: Props) => {
  const [oppFile, setOppFile] = useState<File | null>(null);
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
    if (!oppFile) return;
    setLoading(true);
    const formData = new FormData();
    formData.append("opportunities", oppFile);

    const promise = aps_api
      .post(ENDPOINT.createRunFromOppFile, formData)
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
      disableSubmission={!oppFile}
      config={[
        {
          label: "Opportunity",
          control: "input",
          type: "file",
          accept: ".csv",
          className: "w-full",
          required: true,
          onChange: (e) => onFileChange(e, setOppFile),
        },
      ]}
    />
  );
};

export default RunSchedulerForm;
