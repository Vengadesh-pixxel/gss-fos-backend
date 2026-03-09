"use client";

import FormBuilder from "@/components/form-builder";
import { TOption } from "@/components/multi-select";
import { SAT_LIST, WORK_FLOW_LIST } from "@/constants/global";
import { api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { keepInRange } from "@/lib/utils";
import React, { useState } from "react";
import { toast } from "react-toastify";

type Props = {};

const UploadFDSProductsForm = (props: Props) => {
  const [ephFile, setEphFile] = useState<File | null>(null);
  const [eventsFile, setEventsFile] = useState<File | null>(null);
  const [tleFile, setTleFile] = useState<File | null>(null);
  const [reportsFile, setReportsFile] = useState<File | null>(null);
  const [selectedSat, setSelectedSat] = useState<TOption>();
  const [gseventsFileType, setGSEventsFileType] = useState<number>();
  const [eclipseEeventsFileType, setEclipseEventsFileType] = useState<number>();
  const [selectedWorkflow, setSelectedWorkflow] = useState<TOption>();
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
    if (!eventsFile || !gseventsFileType || !eclipseEeventsFileType ||!selectedSat) return;
    setLoading(true);
    const formData = new FormData();
    formData.append("gs_events_file_type", String(gseventsFileType));
    formData.append("events_file", eventsFile);
    formData.append("eclipse_events_file_type", String(eclipseEeventsFileType));

    if( selectedWorkflow) formData.append("workflow_type", selectedWorkflow?.value);
    if (reportsFile) formData.append("report_file", reportsFile);
    if (ephFile) formData.append("eph_file", ephFile);
    if (tleFile) formData.append("tle_file", tleFile)

    const promise = api
      .post(ENDPOINT.uploadFdsProducts(selectedSat.value), formData)
      .finally(() => setLoading(false));
    toast.promise(promise, {
      success: "🎉 Successfully uploaded FDS Products.",
      error: "Something went wrong",
      pending: "⏳ Uploading FDS Products...",
    });
  };
  return (
    <FormBuilder
      isSubmitting={loading}
      onSubmit={onSubmit}
      disableSubmission={!eventsFile || !gseventsFileType || !eclipseEeventsFileType || !selectedSat}
      config={[
        {
          label: "Satellite",
          control: "select",
          className: "w-full",
          required: true,
          options: SAT_LIST.map((s) => ({ label: s, value: s })),
          selectedOption: selectedSat,
          onSelectChange: setSelectedSat,
        },
        {
          label: "EPH (.xml)",
          control: "input",
          type: "file",
          accept: ".zip",
          className: "w-full",
          onChange: (e) => onFileChange(e, setEphFile),
        },
        {
          label: "TLE (.txt)",
          control: "input",
          type: "file",
          accept: ".zip",
          className: "w-full",
          onChange: (e) => onFileChange(e, setTleFile),
        },
        {
          label: "Report (.txt)",
          control: "input",
          type: "file",
          accept: ".zip",
          className: "w-full",
          onChange: (e) => onFileChange(e, setReportsFile),
        },
        {
          label: "Events (.csv)",
          control: "input",
          type: "file",
          accept: ".zip",
          className: "w-full",
          required: true,
          onChange: (e) => onFileChange(e, setEventsFile),
        },
        {
          label: "GS Events File Type",
          control: "input",
          type: "number",
          className: "w-full",
          min: 1,
          max: 10,
          placeholder: "Enter events file type",
          value: gseventsFileType,
          required: true,
          onChange: (e) =>
            setGSEventsFileType(keepInRange(0, Number(e.target.value), 10)),
        },
        {
          label: "Eclipse Events File Type",
          control: "input",
          type: "number",
          className: "w-full",
          min: 1,
          max: 10,
          placeholder: "Enter events file type",
          value: eclipseEeventsFileType,
          required: true,
          onChange: (e) =>
            setEclipseEventsFileType(keepInRange(0, Number(e.target.value), 10)),
        },
        {
          label: "Workflow Type",
          control: "select",
          className: "w-full",
          selectedOption: selectedWorkflow,
          onSelectChange: setSelectedWorkflow,
          options: WORK_FLOW_LIST
        },
      ]}
    />
  );
};

export default UploadFDSProductsForm;
