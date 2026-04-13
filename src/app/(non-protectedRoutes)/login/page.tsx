"use client";

import { useRouter } from "next/navigation";
import QRCode from "react-qr-code";

interface StepProps {
  num: number;
  text: string;
}

const Step = ({ num, text }: StepProps) => (
  <div className="mb-2.5 flex items-start gap-2.5">
    <div className="mt-px flex h-[22px] min-w-[22px] items-center justify-center rounded-full bg-[#b8972a] text-xs font-bold text-white">
      {num}
    </div>
    <p className="m-0 text-[13px] leading-normal text-[#ccc]">{text}</p>
  </div>
);

export default function YorisLogin() {
  const router = useRouter();

  return (
    <div className=" font-sans">
      <div className="flex h-screen justify-center items-center px-5 py-10">
        <div className="w-full max-w-[380px] rounded-2xl bg-black px-[30px] py-10 text-center">
          <div className="mb-5 inline-flex rounded-xl bg-white p-3">
            <QRCode
              value="https://yoris.africa/qr-login"
              size={160}
              bgColor="#ffffff"
              fgColor="#000000"
            />
          </div>

          <h3 className="mb-4 text-[15px] font-semibold text-white">
            Log in to Yoris Africa by QR Code
          </h3>

          <div className="text-left">
            <Step num={1} text="Open the Yoris app on your phone" />
            <Step
              num={2}
              text="Go to your profile and locate the scanner button"
            />
            <Step
              num={3}
              text="Point your phone at this screen to confirm login"
            />
          </div>

          <button
            type="button"
            onClick={() => router.push("/login/email-otp")}
            className="mt-5 cursor-pointer border-none bg-transparent text-xs uppercase tracking-wide text-[#aaa] hover:text-[#ccc]"
          >
            LOG IN BY Email
          </button>
        </div>
      </div>
    </div>
  );
}
