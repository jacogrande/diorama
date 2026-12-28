import { AlertDialog } from '@kit/alert-dialog';

export default function ExampleAlertDialog() {
  return (
    <AlertDialog.Root>
      <AlertDialog.Trigger data-color="red">Discard draft</AlertDialog.Trigger>
      <AlertDialog.Portal>
        <AlertDialog.Backdrop />
        <AlertDialog.Popup>
          <AlertDialog.Intro>
            <AlertDialog.Title>Discard draft?</AlertDialog.Title>
            <AlertDialog.Description>You can't undo this action.</AlertDialog.Description>
          </AlertDialog.Intro>
          <AlertDialog.Actions>
            <AlertDialog.Close>Cancel</AlertDialog.Close>
            <AlertDialog.Close data-color="red">Discard</AlertDialog.Close>
          </AlertDialog.Actions>
        </AlertDialog.Popup>
      </AlertDialog.Portal>
    </AlertDialog.Root>
  );
}
