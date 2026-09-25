import React, { useEffect, useState } from "react";
import { Box, Button, Stack, TextField, Typography } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { useHistory, useParams, NavLink } from "react-router-dom";
import { T } from "../../../lib/types/common";
import { Messages } from "../../../lib/config";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import { MemberStatus, MemberType } from "../../../lib/enums/member.enum";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/auth.css";

const NavLinkAny = NavLink as unknown as React.ComponentType<any>;

export default function AuthPage() {
  const { mode } = useParams<{ mode?: string }>();
  const history = useHistory();
  const isSignup = mode === "signup";
  const { setAuthMember } = useGlobals();

  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");

  useEffect(() => {
    setMemberNick("");
    setMemberPhone("");
    setMemberPassword("");
  }, [isSignup]);

  const handleUsername = (e: T) => setMemberNick(e.target.value);
  const handlePhone = (e: T) => setMemberPhone(e.target.value);
  const handlePassword = (e: T) => setMemberPassword(e.target.value);

  const handlePasswordKeyDown = (e: T) => {
    if (e.key === "Enter" && isSignup) handleSignupRequest().then();
    else if (e.key === "Enter" && !isSignup) handleLoginRequest().then();
  };

  const handleSignupRequest = async () => {
    try {
      const isFulfill: boolean = memberNick !== "" && memberPhone !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const signupInput: MemberInput = {
        memberNick,
        memberPhone,
        memberPassword,
        memberType: MemberType.USER,
        memberStatus: MemberStatus.ACTIVE,
      };

      const member = new MemberService();
      const result = await member.signup(signupInput);
      setAuthMember(result);
      history.push("/");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const handleLoginRequest = async () => {
    try {
      const isFulfill = memberNick !== "" && memberPassword !== "";
      if (!isFulfill) throw new Error(Messages.error3);

      const loginInput: LoginInput = { memberNick, memberPassword };

      const member = new MemberService();
      const result = await member.login(loginInput);
      setAuthMember(result);
      history.push("/");
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  return (
    <div className="cm-auth-page">
      <NavLinkAny to="/" className="cm-auth-back">
        <ArrowBackIcon fontSize="small" sx={{ mr: 1 }} />
        Back to home
      </NavLinkAny>

      <Stack direction="row" className="cm-auth-page-card">
        <Box className="cm-auth-visual">
          <span className="cm-auth-eyebrow">{isSignup ? "Welcome to the table" : "Good to see you"}</span>
          <Typography className="cm-auth-visual-title">{isSignup ? "Join CoffeeMate" : "Welcome back"}</Typography>
          <Typography className="cm-auth-visual-text">
            {isSignup
              ? "Earn points on every cup, save your favorite order, and skip the line."
              : "Your usual is waiting."}
          </Typography>
        </Box>

        <Stack className="cm-auth-form">
          <div className="cm-auth-tabs">
            <button className={`cm-auth-tab ${!isSignup ? "active" : ""}`} onClick={() => history.push("/auth/login")}>
              Login
            </button>
            <button className={`cm-auth-tab ${isSignup ? "active" : ""}`} onClick={() => history.push("/auth/signup")}>
              Signup
            </button>
          </div>

          <Typography className="cm-auth-form-title">{isSignup ? "Create account" : "Log in"}</Typography>

          <TextField label="Username" variant="outlined" fullWidth margin="normal" value={memberNick} onChange={handleUsername} />
          {isSignup ? (
            <TextField label="Phone number" variant="outlined" fullWidth margin="normal" value={memberPhone} onChange={handlePhone} />
          ) : null}
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            fullWidth
            margin="normal"
            value={memberPassword}
            onChange={handlePassword}
            onKeyDown={handlePasswordKeyDown}
          />

          <Button className="cm-auth-submit" variant="contained" onClick={isSignup ? handleSignupRequest : handleLoginRequest}>
            <LoginIcon sx={{ mr: 1 }} fontSize="small" />
            {isSignup ? "Sign up" : "Log in"}
          </Button>
        </Stack>
      </Stack>
    </div>
  );
}