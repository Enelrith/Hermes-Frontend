export function Errors({ errors }: { errors: string[] }) {
  return errors.map((error, index) => (
    <div className="error" key={index}>
      <p>{error}</p>
    </div>
  ));
}
