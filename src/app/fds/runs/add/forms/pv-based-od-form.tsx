"use client";

import FormBuilder from "@/components/form-builder";
import { TOption } from "@/components/multi-select";
import { SAT_LIST, PV_BASED_OD_SOURCE } from "@/constants/global";
import { api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { AxiosError } from "axios";
import React, { useState } from "react";
import { toast } from "react-toastify";

type Props = {};

const PVBaseOdForm = (props: Props) => {
  const [selectSat, setSelectedSat] = useState<TOption>();
  const [selectSource, setSelectedSource] = useState<TOption>();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async () => {
    try {
      if (!selectSat || !selectSource || !file) return;

      setLoading(true);
      const formData = new FormData();
      formData.append("file", file);
      const res = (
        await api.post(
          ENDPOINT.triggerPvBasedOd(selectSat.value, selectSource.value),
          formData
        )
      ).data;
      if(res) {
        toast.info("Workflow Started!")
      }
    } catch (err) {
      console.log("err", err);
      toast.error((err as AxiosError)?.message)
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormBuilder
      isSubmitting={loading}
      onSubmit={onSubmit}
      config={[
        {
          control: "select",
          options: SAT_LIST.map((opt) => ({
            label: opt,
            value: opt,
          })),
          label: "Satellite",
          selectedOption: selectSat,
          onSelectChange: setSelectedSat,
          className: "w-full",
        },
        {
          control: "select",
          options: PV_BASED_OD_SOURCE,
          label: "Source",
          selectedOption: selectSource,
          onSelectChange: setSelectedSource,
          className: "w-full",
        },
        {
          name: "file",
          control: "input",
          type: "file",
          accept: ".csv",
          className: "w-full",
          onChange: (e) => {
            const file =e.target.files?.[0];
            if(file) setFile(file);
          }
        },
      ]}
    />
  );
};

export default PVBaseOdForm;
