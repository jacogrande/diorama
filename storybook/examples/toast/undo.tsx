import { Toast } from '@kit/toast';
import { Button } from '@kit/button';

export default function UndoToastExample() {
  return (
    <Toast.Provider>
      <ActionButton />
      <Toast.Portal>
        <Toast.Viewport>
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

function ActionButton() {
  const toastManager = Toast.useToastManager();

  function action() {
    const id = toastManager.add({
      title: 'Action performed',
      description: 'You can undo this action.',
      type: 'success',
      timeout: 10000,
      actionProps: {
        children: 'Undo',
        onClick() {
          toastManager.close(id);
          toastManager.add({
            title: 'Action undone',
          });
        },
      },
    });
  }

  return (
    <Button type="button" onClick={action}>
      Perform action
    </Button>
  );
}

function ToastList() {
  const { toasts } = Toast.useToastManager();
  return toasts.map((toast) => (
    <Toast.Root key={toast.id} toast={toast}>
      <Toast.Content>
        <Toast.Text>
          <Toast.Title />
          <Toast.Description />
        </Toast.Text>
        <Toast.Action />
      </Toast.Content>
    </Toast.Root>
  ));
}
