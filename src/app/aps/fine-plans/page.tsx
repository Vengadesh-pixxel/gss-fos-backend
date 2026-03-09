'use client';

import { DataTable } from '@/components/data-table';
import TitleBar from '@/components/title-bar';
import { NotepadTextIcon } from 'lucide-react';
import React from 'react'
import { finePlanTableColumns } from './fine-plan-attr';
import useFinePlans from '@/hooks/useFinePlans';

type Props = {}

const FinePlanPage = (props: Props) => {
    const {finePlans} = useFinePlans();
  return (
    <div className="w-full">
    <TitleBar
      icon={<NotepadTextIcon className="w-7 h-7" />}
      title="Fine Plans"
      subTitle="Contains all fine plans"
    />
    <div className="p-4">
      <div className="pt-4">
        <DataTable
          columns={finePlanTableColumns()}
          data={finePlans || []}
        />
      </div>
    </div>
  </div>
  )
}

export default FinePlanPage