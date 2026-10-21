"use client";

import { useEffect } from "react";
import { checkAuthentication } from "@/services/auth";

export default function AuthChecker() {
  useEffect(() => {
    // Check immediately when app loads
    const user = localStorage.getItem("user");
    if (!user) {
      checkAuthentication();
      return;
    }
    checkAuthentication();

    // Check every 5 minutes
    // const interval = setInterval(() => {
    //   checkAuthentication();
    // }, 60 * 1000);

    // return () => {
    //   clearInterval(interval);
    // };
  }, []);

  return null;
}
