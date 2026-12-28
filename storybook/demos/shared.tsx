import { CaretUpDownIcon, CheckIcon } from '@kit/icons';
import { Select } from '@kit/select';
import { Toast } from '@kit/toast';

export interface Option {
  label: string;
  value: string;
}

interface SelectFieldProps {
  label: string;
  items: Option[];
  name?: string;
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
}

export function SelectField({ label, items, onValueChange, ...props }: SelectFieldProps) {
  return (
    <Select.Field>
      <Select.Root
        items={items}
        onValueChange={(value: string | null) => value !== null && onValueChange?.(value)}
        {...props}
      >
        <Select.Label>{label}</Select.Label>
        <Select.Trigger>
          <Select.Value />
          <Select.Icon>
            <CaretUpDownIcon />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Positioner sideOffset={4}>
            <Select.Popup>
              <Select.List>
                {items.map((item) => (
                  <Select.Item key={item.value} value={item.value}>
                    <Select.ItemIndicator>
                      <CheckIcon />
                    </Select.ItemIndicator>
                    <Select.ItemText>{item.label}</Select.ItemText>
                  </Select.Item>
                ))}
              </Select.List>
            </Select.Popup>
          </Select.Positioner>
        </Select.Portal>
      </Select.Root>
    </Select.Field>
  );
}

/** Renders the toasts of the nearest `Toast.Provider`. */
export function Toasts() {
  const { toasts } = Toast.useToastManager();
  return (
    <Toast.Portal>
      <Toast.Viewport>
        {toasts.map((toast) => (
          <Toast.Root key={toast.id} toast={toast}>
            <Toast.Content>
              <Toast.Text>
                <Toast.Title />
                <Toast.Description />
              </Toast.Text>
              {toast.actionProps ? <Toast.Action /> : <Toast.Close>Dismiss</Toast.Close>}
            </Toast.Content>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}
