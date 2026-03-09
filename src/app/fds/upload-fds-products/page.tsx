import TitleBar from "@/components/title-bar";
import { SettingsIcon, UploadIcon } from "lucide-react";
import React from "react";
import UploadFDSProductsForm from "./upload-fds-products-form";

type Props = {};

const FDSSettingPage = (props: Props) => {
  return (
    <div className="w-full">
      <TitleBar
        icon={<UploadIcon className="w-7 h-7" />}
        title="Upload FDS Products"
        subTitle="Contains all settings for the FDS Dashboard"
      />
      <div className="p-4">
      <UploadFDSProductsForm />
      </div>
    </div>
  );
};

export default FDSSettingPage;
