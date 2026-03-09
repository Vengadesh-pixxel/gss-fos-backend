"use client";

import FormBuilder from "@/components/form-builder";
import { TOption } from "@/components/multi-select";
import { SAT_LIST } from "@/constants/global";
import { aps_api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import React, { useState } from "react";
import { toast } from "react-toastify";

type Props = {};

const SyncSchedulerForm = (props: Props) => {
  const [configFile, setConfigsFile] = useState<File | null>(null);
  const [oppFile, setOppFile] = useState<File | null>(null);
  const [selectedSats, setSelectedSats] = useState<TOption[]>([]);
  const [startTime, setStartTime] = useState<string>("");
  const [endTime, setEndTime] = useState<string>("");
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
    if (!selectedSats || !startTime || !endTime) return;
    setLoading(true);

    const formData = new FormData();
    if (configFile) formData.append("config_file", configFile);
    if (oppFile) formData.append("aps_core_opp_file", oppFile);
  
    const queryParams = new URLSearchParams();
    selectedSats.forEach((sat) => queryParams.append("sats", sat.value));
    queryParams.append("start_time", startTime);
    queryParams.append("end_time", endTime);

    const promise = aps_api
      .post(`${ENDPOINT.syncOptimiser}?${queryParams.toString()}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .finally(() => setLoading(false));
      toast.success("Run started successfully!"); 
  };
  return (
    <FormBuilder
      isSubmitting={loading}
      onSubmit={onSubmit}
      disableSubmission={!selectedSats || !startTime || !endTime}
      config={[
        {
          label: "Satellites",
          control: "multi-select",
          className: "w-full",
          required: true,
          options: SAT_LIST.map((s) => ({ label: s, value: s })),
          selectedOptions: selectedSats,
          onSelectChange: setSelectedSats,
        },
        {
          label: "Start Time",
          control: "datetime",
          className: "w-full",
          required: true,
          date: startTime,
          onDateChange: setStartTime,
        },
        {
          label: "End Time",
          control: "datetime",
          className: "w-full",
          required: true,
          date: endTime,
          onDateChange: setEndTime,
        },
        {
          label: "Config file",
          control: "input",
          type: "file",
          accept: ".yml",
          className: "w-full",
          onChange: (e) => onFileChange(e, setConfigsFile),
        },
        {
          label: "Opp file",
          control: "input",
          type: "file",
          accept: ".csv",
          className: "w-full",
          onChange: (e) => onFileChange(e, setOppFile),
        },
      ]}
    />
  );
};

export default SyncSchedulerForm;
