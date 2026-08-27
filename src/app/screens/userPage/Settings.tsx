import React, { useState } from "react";
import { Box } from "@mui/material";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import Button from "@mui/material/Button";
import { useGlobals } from "../../hooks/useGlobals";
import { MemberUpdateInput } from "../../../lib/types/member";
import { T } from "../../../lib/types/common";
import { Messages, serverApi } from "../../../lib/config";
import { sweetErrorHandling, sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";
import MemberService from "../../services/MemberService";

export function Settings() {
  const { authMember, setAuthMember } = useGlobals();
  const [memberImagePreview, setMemberImagePreview] = useState<string>(
    authMember?.memberImage ? `${serverApi}/${authMember.memberImage}` : "/icons/default-user.svg"
  );
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [memberUpdateInput, setMemberUpdateInput] = useState<MemberUpdateInput>({
    memberNick: authMember?.memberNick,
    memberPhone: authMember?.memberPhone,
    memberAddress: authMember?.memberAddress,
    memberDesc: authMember?.memberDesc,
  });

  const memberNickHandler = (e: T) => setMemberUpdateInput((prev) => ({ ...prev, memberNick: e.target.value }));
  const memberPhoneHandler = (e: T) => setMemberUpdateInput((prev) => ({ ...prev, memberPhone: e.target.value }));
  const memberAddressHandler = (e: T) => setMemberUpdateInput((prev) => ({ ...prev, memberAddress: e.target.value }));
  const memberDescriptionHandler = (e: T) => setMemberUpdateInput((prev) => ({ ...prev, memberDesc: e.target.value }));

  const handleSubmitButton = async () => {
    try {
      if (!authMember) throw new Error(Messages.error2);
      if (
        !memberUpdateInput.memberNick ||
        !memberUpdateInput.memberPhone ||
        !memberUpdateInput.memberAddress ||
        !memberUpdateInput.memberDesc
      ) {
        throw new Error(Messages.error3);
      }

      const member = new MemberService();
      const result = await member.updateMember(memberUpdateInput, imageFile || undefined);
      setAuthMember(result);

      await sweetTopSmallSuccessAlert("Profile updated!", 900);
    } catch (err) {
      console.log(err);
      sweetErrorHandling(err).then();
    }
  };

  const handleImageViewer = (e: T) => {
    const file = e.target.files[0];
    if (!file) return;
    const validateImageTypes = ["image/jpg", "image/jpeg", "image/png"];

    if (!validateImageTypes.includes(file.type)) {
      sweetErrorHandling(Messages.error5).then();
    } else {
      setImageFile(file);
      setMemberImagePreview(URL.createObjectURL(file));
    }
  };

  return (
    <Box className={"settings"}>
      <Box className={"member-media-frame"}>
        <img src={memberImagePreview} className={"mb-image"} alt="avatar" />
        <div className={"media-change-box"}>
          <span>Upload photo</span>
          <p>JPG, JPEG, PNG only</p>
          <div className={"up-del-box"}>
            <Button component="label">
              <CloudUploadIcon />
              <input type="file" hidden onChange={handleImageViewer} />
            </Button>
          </div>
        </div>
      </Box>

      <Box className={"input-frame"}>
        <div className={"long-input"}>
          <label className={"spec-label"}>Username</label>
          <input className={"spec-input"} type="text" value={memberUpdateInput.memberNick || ""} onChange={memberNickHandler} />
        </div>
      </Box>
      <Box className={"input-frame"}>
        <div className={"short-input"}>
          <label className={"spec-label"}>Phone</label>
          <input className={"spec-input"} type="text" value={memberUpdateInput.memberPhone || ""} onChange={memberPhoneHandler} />
        </div>
        <div className={"short-input"}>
          <label className={"spec-label"}>Address</label>
          <input className={"spec-input"} type="text" value={memberUpdateInput.memberAddress || ""} onChange={memberAddressHandler} />
        </div>
      </Box>
      <Box className={"input-frame"}>
        <div className={"long-input"}>
          <label className={"spec-label"}>About you</label>
          <textarea className={"spec-textarea"} value={memberUpdateInput.memberDesc || ""} onChange={memberDescriptionHandler} />
        </div>
      </Box>
      <Box className={"save-box"}>
        <Button variant={"contained"} className="save-btn" onClick={handleSubmitButton}>
          Save changes
        </Button>
      </Box>
    </Box>
  );
}
