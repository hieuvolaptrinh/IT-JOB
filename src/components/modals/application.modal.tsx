"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/shadcn/dialog";
import ApplicationForm from "@/components/forms/application.form";

interface ApplicationModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  jobId: number;
  jobTitle: string;
  companyName: string;
}

export default function ApplicationModal({
  open,
  onOpenChange,
  jobId,
  jobTitle,
  companyName,
}: ApplicationModalProps) {
  const handleClose = () => {
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[90vw] max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl">Ứng tuyển công việc</DialogTitle>
          <DialogDescription>
            <div className="mt-2">
              <p className="font-semibold text-gray-900 dark:text-gray-100">{jobTitle}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{companyName}</p>
            </div>
          </DialogDescription>
        </DialogHeader>
        
        <ApplicationForm
          jobId={jobId}
          jobTitle={jobTitle}
          companyName={companyName}
          onClose={handleClose}
          isModal={true}
        />
      </DialogContent>
    </Dialog>
  );
}
