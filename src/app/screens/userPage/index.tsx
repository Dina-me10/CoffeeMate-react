import React, { useEffect } from "react";
import { Box, Container, Stack, Typography } from "@mui/material";
import { Settings } from "./Settings";
import { useHistory } from "react-router-dom";
import { useGlobals } from "../../hooks/useGlobals";
import "../../../css/userPage.css";
import { MemberType } from "../../../lib/enums/member.enum";
import { serverApi } from "../../../lib/config";

export default function UserPage() {
  const history = useHistory();
  const { authMember } = useGlobals();

  useEffect(() => {
    if (!authMember) history.push("/");
  }, [authMember, history]);

  if (!authMember) return null;

  return (
    <div className={"user-page"}>
      <div className="user-page-hero">
        <Container>
          <Typography className="products-eyebrow">Your CoffeeMate profile</Typography>
          <Typography className="products-title">My Page</Typography>
        </Container>
      </div>
      <Container>
        <Stack className={"my-page-frame"} direction="row">
          <Stack className={"my-page-left"}>
            <Box className={"menu-name"}>Modify member details</Box>
            <Box className={"menu-content"}>
              <Settings />
            </Box>
          </Stack>

          <Stack className={"my-page-right"}>
            <Box className={"order-info-box"}>
              <Box display={"flex"} flexDirection={"column"} alignItems={"center"}>
                <img
                  src={authMember?.memberImage ? `${serverApi}/${authMember.memberImage}` : "/icons/default-user.svg"}
                  className={"order-user-avatar"}
                  alt="you"
                />
                <span className={"order-user-name"}>{authMember?.memberNick}</span>
                <span className={"order-user-prof"}>
                  {authMember?.memberType === MemberType.CAFE ? "Staff" : "Member"} · {authMember?.memberPoints ?? 0} points
                </span>
                <span className={"order-user-address-txt"}>
                  {authMember?.memberAddress ? authMember.memberAddress : "No address on file"}
                </span>
              </Box>
              <p className={"user-desc"}>
                {authMember?.memberDesc ? authMember.memberDesc : "Tell us a little about yourself."}
              </p>
            </Box>
          </Stack>
        </Stack>
      </Container>
    </div>
  );
}
