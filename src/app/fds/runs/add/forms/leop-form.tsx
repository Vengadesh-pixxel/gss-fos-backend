"use client";

import FormBuilder from "@/components/form-builder";
import { TOption } from "@/components/multi-select";
import { LAUNCH_FILE, LAUNCH_VEHICLE, SAT_LIST } from "@/constants/global";
import { api } from "@/lib/api";
import { ENDPOINT } from "@/lib/endpoints";
import { AxiosError } from "axios";
import { useState } from "react";
import { toast } from "react-toastify";


type Props = {};

const LeopForm = (props: Props) => {
  const [selectSat, setSelectedSat] = useState<TOption>();
  const [launchVehicle, setLaunchVehicle] = useState<TOption>();
  const [launchFile, setLaunchFile] = useState<TOption>();
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);


  const onSubmit = async () => {
    try {
      if (!selectSat || !launchVehicle || !launchFile || !file) return;

      setLoading(true);
      const formData = new FormData();
      formData.append("file", file);
      const res = (
        await api.post(
          ENDPOINT.triggerLeop(selectSat.value, launchVehicle.value, launchFile.value),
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
          options: LAUNCH_VEHICLE,
          label: "Launch Vehicle",
          selectedOption: launchVehicle,
          onSelectChange: setLaunchVehicle,
          className: "w-full",
        },
        {
          control: "select",
          options: LAUNCH_FILE,
          label: "Launch File",
          selectedOption: launchFile,
          onSelectChange: setLaunchFile,
          className: "w-full",
        },
        {
          name: "file",
          control: "input",
          type: "file",
          accept: ".yaml",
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

export default LeopForm;
