import React from 'react';
import { Dialog, DialogTitle, DialogContent, DialogActions, Button, Typography, Grow } from '@mui/material';
import styled from 'styled-components';
import { TransitionProps } from '@mui/material/transitions';

interface ConfirmationModalProps {
  open: boolean;
  title: string;
  desc: string;
  onConfirm: () => void;
  onClose?: () => void;
}

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & { children: React.ReactElement },
  ref: React.Ref<unknown>
) {
  return <Grow ref={ref} {...props} />;
});

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ open, title, desc, onConfirm, onClose }) => {
  return (
    <StyledDialog
      open={open}
      onClose={onClose}
      TransitionComponent={Transition}
      keepMounted
      aria-labelledby="confirmation-dialog-title"
      aria-describedby="confirmation-dialog-description"
      fullWidth
      maxWidth="xs"
    >
      <DialogTitle id="confirmation-dialog-title">{title}</DialogTitle>
      <DialogContent>
        <Typography id="confirmation-dialog-description">{desc}</Typography>
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'center', paddingBottom: 2 }}>
        <Button variant="outlined" onClick={onClose}>
          Cancel
        </Button>
        <Button variant="contained" onClick={onConfirm}>
          Confirm
        </Button>
      </DialogActions>
    </StyledDialog>
  );
};

const StyledDialog = styled(Dialog)`
  .MuiDialog-paper {
    padding: 24px;
    border-radius: 12px;
    text-align: center;
  }
`;

export default ConfirmationModal;