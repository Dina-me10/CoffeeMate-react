import React, { useState } from "react";
import { Backdrop, Box, Button, Fade, Modal, Stack, TextField, Typography } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import { T } from "../../../lib/types/common";
import { Messages } from "../../../lib/config";
import { LoginInput, MemberInput } from "../../../lib/types/member";
import MemberService from "../../services/MemberService";
import { MemberStatus, MemberType } from "../../../lib/enums/member.enum";
import { sweetErrorHandling } from "../../../lib/sweetAlert";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/auth.css";

interface AuthenticationModalProps {
  signupOpen: boolean;
  loginOpen: boolean;
  handleSignupClose: () => void;
  handleLoginClose: () => void;
}

export default function AuthenticationModal(props: AuthenticationModalProps) {
  const { signupOpen, loginOpen, handleSignupClose, handleLoginClose } = props;
  const [memberNick, setMemberNick] = useState<string>("");
  const [memberPhone, setMemberPhone] = useState<string>("");
  const [memberPassword, setMemberPassword] = useState<string>("");
  const { setAuthMember } = useGlobals();

  const handleUsername = (e: T) => setMemberNick(e.target.value);
  const handlePhone = (e: T) => setMemberPhone(e.target.value);
  const handlePassword = (e: T) => setMemberPassword(e.target.value);

  const handlePasswordKeyDown = (e: T) => {
    if (e.key === "Enter" && signupOpen) handleSignupRequest().then();
    else if (e.key === "Enter" && loginOpen) handleLoginRequest().then();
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
      handleSignupClose();
    } catch (err) {
      console.log(err);
      handleSignupClose();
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
      handleLoginClose();
    } catch (err) {
      console.log(err);
      handleLoginClose();
      sweetErrorHandling(err).then();
    }
  };

  return (
    <div>
      <Modal
        className="cm-auth-modal"
        open={signupOpen}
        onClose={handleSignupClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 400 } }}
      >
        <Fade in={signupOpen}>
          <Stack direction="row" className="cm-auth-card">
            <Box className="cm-auth-visual">
              <span className="cm-auth-eyebrow">Welcome to the table</span>
              <Typography className="cm-auth-visual-title">Join CoffeeMate</Typography>
              <Typography className="cm-auth-visual-text">
                Earn points on every cup, save your favorite order, and skip the line.
              </Typography>
            </Box>
            <Stack className="cm-auth-form">
              <Typography className="cm-auth-form-title">Create account</Typography>
              <TextField label="Username" variant="outlined" fullWidth margin="normal" onChange={handleUsername} />
              <TextField label="Phone number" variant="outlined" fullWidth margin="normal" onChange={handlePhone} />
              <TextField
                label="Password"
                type="password"
                variant="outlined"
                fullWidth
                margin="normal"
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
              <Button className="cm-auth-submit" variant="contained" onClick={handleSignupRequest}>
                <LoginIcon sx={{ mr: 1 }} fontSize="small" />
                Sign up
              </Button>
            </Stack>
          </Stack>
        </Fade>
      </Modal>

      <Modal
        className="cm-auth-modal"
        open={loginOpen}
        onClose={handleLoginClose}
        closeAfterTransition
        slots={{ backdrop: Backdrop }}
        slotProps={{ backdrop: { timeout: 400 } }}
      >
        <Fade in={loginOpen}>
          <Stack direction="row" className="cm-auth-card cm-auth-card-login">
            <Box className="cm-auth-visual">
              <span className="cm-auth-eyebrow">Good to see you</span>
              <Typography className="cm-auth-visual-title">Welcome back</Typography>
              <Typography className="cm-auth-visual-text">Your usual is waiting.</Typography>
            </Box>
            <Stack className="cm-auth-form">
              <Typography className="cm-auth-form-title">Log in</Typography>
              <TextField label="Username" variant="outlined" fullWidth margin="normal" onChange={handleUsername} />
              <TextField
                label="Password"
                type="password"
                variant="outlined"
                fullWidth
                margin="normal"
                onChange={handlePassword}
                onKeyDown={handlePasswordKeyDown}
              />
              <Button className="cm-auth-submit" variant="contained" onClick={handleLoginRequest}>
                <LoginIcon sx={{ mr: 1 }} fontSize="small" />
                Log in
              </Button>
            </Stack>
          </Stack>
        </Fade>
      </Modal>
    </div>
  );
}
