import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup as Base } from '@base-ui/react/toggle-group';
import { styled } from './styled';
import s from './toggle-group.module.css';

export const ToggleGroup = styled(Base, s.Panel);
/** `Toggle` with the group's own button styles. */
export const ToggleGroupItem = styled(Toggle, s.Button);
