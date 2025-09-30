export interface IFormStructure {
  otype: string;
  type: string;
  label?: string;
  name: string;
  mask?: string;
  maxLength?: string;
  min?: number;
  max?: number;
  required: boolean;
  value?: string | number | boolean;
  options?: { label: string; value: number | string | boolean }[];
  validations?: {
    name: string;
    validator: string;
    message: string;
  }[];
}
