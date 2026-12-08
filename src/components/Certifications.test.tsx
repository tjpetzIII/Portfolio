import { render, screen } from "@testing-library/react";
import Certifications from "./Certifications";
import { certifications } from "@/lib/data";

describe("Certifications", () => {
  it("renders the section heading", () => {
    render(<Certifications />);
    expect(screen.getByRole("heading", { level: 2, name: "Certifications" })).toBeInTheDocument();
  });

  it("renders each certification's name, issuer and date", () => {
    render(<Certifications />);
    for (const cert of certifications) {
      expect(screen.getByRole("heading", { level: 3, name: cert.name })).toBeInTheDocument();
      expect(screen.getByText(cert.issuer)).toBeInTheDocument();
      expect(screen.getByText(cert.date)).toBeInTheDocument();
    }
  });

  it("renders a credential ID only when one is set", () => {
    render(<Certifications />);
    for (const cert of certifications) {
      if (cert.credentialId) {
        expect(screen.getByText(cert.credentialId)).toBeInTheDocument();
      }
    }
  });
});
