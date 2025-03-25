import React from 'react';
import { Button, ButtonProps } from '@mui/material';
import ConfirmationModal from './confirm-dialog';

interface ConfirmButtonProps extends Omit<ButtonProps, 'onClick'> {
  title: string;
  desc: string;
  onConfirm: () => void;
  confirmButtonText?: string;
  cancelButtonText?: string;
  modalProps?: {
    maxWidth?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  };
}

const ConfirmButton: React.FC<ConfirmButtonProps> = ({
  title,
  desc,
  onConfirm,
  confirmButtonText = 'Confirm',
  cancelButtonText = 'Cancel',
  modalProps,
  children,
  ...buttonProps
}) => {
  const [open, setOpen] = React.useState(false);

  const handleConfirm = () => {
    onConfirm();
    setOpen(false);
  };

  return (
    <>
      <Button
        {...buttonProps}
        onClick={() => setOpen(true)}
      >
        {children}
      </Button>

      <ConfirmationModal
        open={open}
        title={title}
        desc={desc}
        onConfirm={handleConfirm}
        onClose={() => setOpen(false)}
        {...modalProps}
      />
    </>
  );
};

export default ConfirmButton;