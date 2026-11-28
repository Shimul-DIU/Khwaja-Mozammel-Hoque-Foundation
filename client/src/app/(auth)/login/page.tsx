
"use client";

import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import axios from "axios";
import axiosInstance from "@/lib/axios";
import { Mail, Lock, Eye, EyeOff, Loader2 } from "lucide-react";
import Image from "next/image";
import { useLanguage, type Language } from "@/context/LanguageContext";

const loginCopy = {
  en: {
    registrationPrompt: "Don't have an account?",
    registrationLink: "Registration",
    foundationLabel: "KMRF Foundation",
    foundationTitle: "Serving humanity with the light of education",
    foundationDescription: "Our commitment to stand beside people through education and service.",
    cardTitle: "Sign in to your account",
    emailLabel: "Email Address",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter your password",
    hidePassword: "Hide password",
    showPassword: "Show password",
    forgotPassword: "Forgot password?",
    loggingIn: "Logging in...",
    login: "Login",
    managementSystem: "KMRF Management System",
    secureAccess: "Secure access for authorized users",
    emailRequired: "Please enter your email.",
    passwordRequired: "Please enter your password.",
    profileMissing: "Login succeeded, but the profile ID was not found.",
    loginFailed: "Login was not successful.",
    invalidCredentials: "Email or password is incorrect.",
  },
  bn: {
    registrationPrompt: "অ্যাকাউন্ট নেই?",
    registrationLink: "নিবন্ধন",
    foundationLabel: "কেএমআরএফ ফাউন্ডেশন",
    foundationTitle: "মানবতার সেবায়, শিক্ষার আলোয়",
    foundationDescription: "শিক্ষা ও সেবার মাধ্যমে মানুষের পাশে থাকার অঙ্গীকার।",
    cardTitle: "আপনার অ্যাকাউন্টে লগইন করুন",
    emailLabel: "ইমেইল ঠিকানা",
    passwordLabel: "পাসওয়ার্ড",
    passwordPlaceholder: "আপনার পাসওয়ার্ড দিন",
    hidePassword: "পাসওয়ার্ড লুকান",
    showPassword: "পাসওয়ার্ড দেখান",
    forgotPassword: "পাসওয়ার্ড ভুলে গেছেন?",
    loggingIn: "লগইন হচ্ছে...",
    login: "লগইন",
    managementSystem: "কেএমআরএফ ম্যানেজমেন্ট সিস্টেম",
    secureAccess: "অনুমোদিত ব্যবহারকারীদের জন্য নিরাপদ প্রবেশ",
    emailRequired: "ইমেইল প্রদান করুন।",
    passwordRequired: "পাসওয়ার্ড প্রদান করুন।",
    profileMissing: "লগইন সফল হয়েছে, কিন্তু প্রোফাইল আইডি পাওয়া যায়নি।",
    loginFailed: "লগইন করা সম্ভব হয়নি।",
    invalidCredentials: "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।",
  },
} satisfies Record<Language, Record<string, string>>;

function translateLoginError(message: string, language: Language) {
  const copy = loginCopy[language];
  const normalized = message.trim().toLowerCase();

  if (normalized === "please enter your email." ||
      normalized === "ইমেইল প্রদান করুন।") return copy.emailRequired;
  if (normalized === "please enter your password." ||
      normalized === "পাসওয়ার্ড প্রদান করুন।") return copy.passwordRequired;
  if (normalized.includes("profile id") ||
      normalized.includes("প্রোফাইল আইডি")) return copy.profileMissing;
  if (normalized === "email or password is incorrect." ||
      normalized === "ইমেইল অথবা পাসওয়ার্ড সঠিক নয়।") {
    return copy.invalidCredentials;
  }
  if (normalized === "login was not successful." ||
      normalized === "লগইন করা সম্ভব হয়নি।") {
    return copy.loginFailed;
  }
  return message;
}

function RegistrationLink() {
  const searchParams = useSearchParams();
  const { language } = useLanguage();
  const copy = loginCopy[language];
  const role = searchParams.get("role")?.toLowerCase();

  if (role && role !== "user") {
    return null;
  }

  return (
    <p className="mt-5 text-sm text-gray-500">
      {copy.registrationPrompt}{" "}
      <Link
        href="/registration"
        className="font-semibold text-[#123d2a] hover:underline"
      >
        {copy.registrationLink}
      </Link>
    </p>
  );
}

export default function LoginPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const copy = loginCopy[language];

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (
    e: FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");

    if (!email.trim()) {
      setError(copy.emailRequired);
      return;
    }

    if (!password) {
      setError(copy.passwordRequired);
      return;
    }

    try {
      setLoading(true);

      const response = await axiosInstance.post(
        "/api/auth/loginDevotee",
        {
          email: email.trim(),
          password,
        }
      );

      if (response.data?.success) {
        const userData = response.data?.data;
        const kmrfId = userData?.kmrf_id ?? userData?.kmrfId ?? userData?.id;

        if (!kmrfId) {
          setError(copy.profileMissing);
          return;
        }

        router.push(`/dashboard?kmrfId=${encodeURIComponent(String(kmrfId))}`);
      } else {
        setError(
          translateLoginError(
            response.data?.message || copy.loginFailed,
            language
          )
        );
      }
    } catch (error) {
      console.error("Login error:", error);

      setError(
        translateLoginError(
          (axios.isAxiosError(error) && error.response?.data?.message) ||
          copy.invalidCredentials,
          language
        )
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="soft-page-gradient flex min-h-screen items-center justify-center px-4 py-8 sm:py-10">
      <div className="grid w-full max-w-6xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <section className="relative mx-auto h-56 w-full max-w-md overflow-hidden rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.14)] sm:h-72 lg:mx-0 lg:h-[640px] lg:max-w-none">
          <Image
            src="/studyActivity.jpg"
            alt={language === "bn"
              ? "ফাউন্ডেশন সদস্যদের শিক্ষার্থীদের সহায়তা"
              : "Foundation members supporting students"}
            fill
            priority
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#082c21]/90 via-[#082c21]/20 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8 lg:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-100">
              {copy.foundationLabel}
            </p>
            <h1 className="mt-3 max-w-lg text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
              {copy.foundationTitle}
            </h1>
            <p className="mt-3 max-w-md text-sm leading-6 text-white/85 sm:text-base">
              {copy.foundationDescription}
            </p>
          </div>
        </section>

        <div className="mx-auto w-full max-w-md">

        {/* Login Card */}
        <div className="rounded-2xl bg-white p-7 shadow-[0_15px_50px_rgba(0,0,0,0.08)] sm:p-9">

          <div className="mb-7 ">
            <div className="flex justify-center">
              <Image
                src="/logo.png"
                alt="KMRF Logo"
                width={80}
                height={80}
              />
            </div>
            <p className="mt-1 roboto-slab  text-lg sm:text-2xl flex justify-center font-semibold">
              KMRF
            </p>
            <p className=" text-base flex justify-center text-gray-500">{copy.cardTitle}</p>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="mb-2 block  font-medium text-gray-700"
              >
                {copy.emailLabel}
              </label>

              <div className="relative">
                <Mail
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  placeholder="example@email.com"
                  autoComplete="email"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-4 text-sm text-gray-900 outline-none transition focus:border-[#123d2a] focus:bg-white focus:ring-2 focus:ring-[#123d2a]/10"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="mb-2 block  font-medium text-gray-700"
              >
                {copy.passwordLabel}
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  id="password"
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder={copy.passwordPlaceholder}
                  autoComplete="current-password"
                  className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3.5 pl-11 pr-12 text-sm text-gray-900 outline-none transition focus:border-[#123d2a] focus:bg-white focus:ring-2 focus:ring-[#123d2a]/10"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 transition hover:text-[#123d2a]"
                  aria-label={
                    showPassword
                      ? copy.hidePassword
                      : copy.showPassword
                  }
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                {translateLoginError(error, language)}
              </div>
            )}

            {/* Forgot Password */}
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  router.push("/forgot-password")
                }
                className="text-sm font-medium text-[#123d2a] hover:underline"
              >
                {copy.forgotPassword}
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#123d2a] py-3.5 font-semibold text-white shadow-md transition hover:bg-[#0d3021] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2
                    size={19}
                    className="animate-spin"
                  />
                  {copy.loggingIn}
                </>
              ) : (
                copy.login
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-7 border-t border-gray-100 pt-6 text-center">
            <p className="text-xs text-gray-500">
              {copy.managementSystem}
            </p>

            <p className="mt-1 text-xs text-gray-400">
              {copy.secureAccess}
            </p>

            <Suspense fallback={null}>
              <RegistrationLink />
            </Suspense>
          </div>
        </div>
        </div>
      </div>
    </main>
  );
}

