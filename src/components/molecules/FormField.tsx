import Label from "../atoms/Label";
import Input from "../atoms/Input";

interface FormFieldProps {
  label: string;
  type?: "text" | "email" | "password" | "url" | "textarea" | "number";
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  id?: string;
}

const FormField = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  required = false,
  id,
}: FormFieldProps) => {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(e.target.value);
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    onChange?.(e.target.value);
  };

  return (
    <div>
      <Label htmlFor={id}>{label}</Label>
      {type === "textarea" ? (
        <textarea
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={handleTextareaChange}
          required={required}
          className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-green-500 focus:border-green-500"
        />
      ) : (
        <Input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={handleInputChange}
          required={required}
        />
      )}
    </div>
  );
};

export default FormField;
