import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Button } from "./ui/button";
import { DownloadIcon, FileArchiveIcon } from "lucide-react";
import { TFile } from "@/types/TRun";
import { downloadFile } from "@/lib/utils";

type Props = {
  downloads: {
    label: string;
    files: TFile[];
  }[];
};

const DownloadFileSheet = ({ downloads }: Props) => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant={'outline'}>
          <DownloadIcon className="w-4 h-4" />
          Download Files
        </Button>
      </SheetTrigger>
      <SheetContent className="min-w-[500px]">
        <SheetHeader>
          <SheetTitle>Download Run Files</SheetTitle>
        </SheetHeader>
        <div className="flex flex-col gap-2 overflow-scroll max-h-[94%]">
          <Accordion type="multiple" defaultValue={downloads.map(d => d.label)}>
            {downloads.map((d) => (
              <AccordionItem key={d.label} value={d.label} >
                <AccordionTrigger >{d.label}</AccordionTrigger>
                <AccordionContent className="flex flex-col gap-2">
                  {d.files?.length === 0 ? (
                    <div className="text-sm font-medium text-slate-500 text-center">
                      No File to download
                    </div>
                  ) : (
                    <>
                      <Button variant={"outline"} className="flex items-center">
                        <FileArchiveIcon className="w-5 h-5" />
                        Download Zip
                      </Button>
                      {d.files?.map((f) => (
                        <Button
                          key={f.name}
                          variant={"outline"}
                          className="justify-between"
                          onClick={() => {
                            downloadFile(`${f.downloadURL}`, f.fileName)
                          }}
                        >
                          {f.name}
                          <DownloadIcon className="w-4 h-4" />
                        </Button>
                      ))}
                    </>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default DownloadFileSheet;
