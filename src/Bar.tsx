export function Bar({ value }: { value: number }) {
  return (
    <div className="bar">
      <span style={{ width: value + "%" }} />
    </div>
  );
}
