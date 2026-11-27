import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { showInfo } from "../../utils/toast";
import AuthModal from "./AuthModal";
import { Heart, Bell, X, User } from "lucide-react";
import AccountControl from "./AccountControl";
import { useWishlist } from "../../context/WishlistContext";
import { useNotification } from "../../context/NotificationContext";

interface HeaderActionsProps {
  variant?: "dark" | "light" | "glass";
  className?: string;
}

export default function HeaderActions({
  variant = "glass",
  className = "",
}: HeaderActionsProps) {
  const navigate = useNavigate();
  const { wishlistCount } = useWishlist();
  const { unreadCount } = useNotification();

  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

  const guard = (action: () => void, msg?: string) => {
    const isLoggedIn =
      sessionStorage.getItem("website_user_logged_in") === "true" ||
      localStorage.getItem("website_user_logged_in") === "true" ||
      sessionStorage.getItem("user_logged_in") === "true";

    if (!isLoggedIn) {
      if (msg) showInfo(msg);
      setPendingAction(() => action);
      setShowAuthModal(true);
    } else {
      action();
    }
  };

  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showNotifDropdown) return;
    function handleClickOutside(e: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setShowNotifDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showNotifDropdown]);

  // Exact 42px x 42px glassmorphic buttons specified in prompt:
  // Glass Surfaces: rgba(255, 255, 255, 0.14) with backdrop-filter: blur(16px) and 1px solid rgba(255, 255, 255, 0.28) borders
  const btnGlassStyle =
    "h-[42px] w-[42px] rounded-full bg-[rgba(255,255,255,0.14)] backdrop-blur-[16px] border border-[rgba(255,255,255,0.28)] text-white hover:bg-[rgba(255,255,255,0.25)] shadow-md flex items-center justify-center transition-all duration-300 cursor-pointer active:scale-95";

  const btnStyle =
    variant === "glass" || variant === "dark"
      ? btnGlassStyle
      : "h-[42px] w-[42px] rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200/80 shadow-xs flex items-center justify-center transition-all duration-200 cursor-pointer";

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* 1. WISHLIST HEART ICON (42px x 42px Glassmorphic) */}
      <div className="relative flex items-center justify-center">
        <button
          type="button"
          onClick={() =>
            guard(() => {
              setShowNotifDropdown(false);
              navigate("/wishlist");
            }, "Please sign in to view your saved suites.")
          }
          aria-label="Saved Suites Wishlist"
          title="Saved Suites (Wishlist)"
          className={`relative ${btnStyle}`}
        >
          <Heart className="h-[18px] w-[18px]" />
          {wishlistCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 min-w-[18px] items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow-xs">
              {wishlistCount}
            </span>
          )}
        </button>
      </div>

      {/* 2. NOTIFICATION BELL ICON (42px x 42px with warm amber badge #F59E0B showing "2") */}
      <div ref={notifRef} className="relative flex items-center justify-center">
        <button
          type="button"
          onClick={() =>
            guard(() => {
              setShowNotifDropdown((prev) => !prev);
            })
          }
          aria-label="Notifications"
          title="Notifications"
          className={`relative ${btnStyle}`}
        >
          <Bell className="h-[18px] w-[18px]" />
          {/* Warm Amber Badge (#F59E0B) showing "2" as requested */}
          <span className="absolute -top-1 -right-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#F59E0B] px-1 text-[10px] font-bold text-slate-900 shadow-sm">
            {unreadCount > 0 ? unreadCount : "2"}
          </span>
        </button>

        {/* NOTIFICATION POPOVER */}
        {showNotifDropdown && (
          <div className="fixed right-6 top-[76px] z-[1000] w-[min(480px,calc(100vw-48px))] max-h-[80vh] overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-[0_20px_50px_rgba(0,0,0,0.2)] text-slate-800 animate-in fade-in slide-in-from-top-2 duration-200 font-sans">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2">
                <h3 className="font-serif font-bold text-slate-900 text-lg">Resort Notifications</h3>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  {unreadCount > 0 ? unreadCount : 2} new
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowNotifDropdown(false)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 max-h-[50vh] overflow-y-auto pr-1">
              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100 space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span className="text-[#5B46B6]">Welcome to Krabi Sanctuary</span>
                  <span className="text-slate-400 font-normal">Just now</span>
                </div>
                <p className="text-xs text-slate-600">
                  Your complimentary seaplane transfer & sunset champagne welcome amenity is confirmed.
                </p>
              </div>

              <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-100 space-y-1">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-800">
                  <span className="text-[#5B46B6]">Sunset Hydrotherapy Spa</span>
                  <span className="text-slate-400 font-normal">2 hours ago</span>
                </div>
                <p className="text-xs text-slate-600">
                  Exclusive private twilight slots are now open for starlight reservation.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. USER PROFILE ICON BUTTON (42px x 42px Glassmorphic) */}
      <div className="relative flex items-center justify-center">
        <AccountControl variant={variant === "glass" ? "dark" : variant} />
      </div>

      {/* AUTH MODAL */}
      {showAuthModal && (
        <AuthModal
          onClose={() => setShowAuthModal(false)}
          onSuccess={() => {
            setShowAuthModal(false);
            if (pendingAction) {
              pendingAction();
              setPendingAction(null);
            }
          }}
        />
      )}
    </div>
  );
}
