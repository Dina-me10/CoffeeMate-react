import React, { useState } from "react";
import { Box, Container, Stack, Tabs, Typography } from "@mui/material";
import Tab from "@mui/material/Tab";
import Accordion from "@mui/material/Accordion";
import AccordionSummary from "@mui/material/AccordionSummary";
import AccordionDetails from "@mui/material/AccordionDetails";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Button from "@mui/material/Button";
import TabContext from "@mui/lab/TabContext";
import TabPanel from "@mui/lab/TabPanel";
import "../../../css/help.css";
import { faq } from "../../../lib/data/faq";
import { terms } from "../../../lib/data/terms";
import { sweetTopSmallSuccessAlert } from "../../../lib/sweetAlert";

export default function HelpPage() {
  const [value, setValue] = useState("1");

  const handleChange = (e: React.SyntheticEvent, newValue: string) => setValue(newValue);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sweetTopSmallSuccessAlert("Message sent — we'll get back to you soon!", 1400);
  };

  return (
    <div className={"help-page"}>
      <div className="help-hero">
        <Container>
          <Typography className="products-eyebrow"> Questions / Answers </Typography>
          <Typography className="products-title">We`re here to help </Typography>
        </Container>
      </div>
      <Container className={"help-container"}>
        <TabContext value={value}>
          <Box className={"help-menu"}>
            <Tabs value={value} onChange={handleChange} className={"help-tabs"}>
              <Tab label="Terms" value={"1"} />
              <Tab label="FAQ" value={"2"} />
              <Tab label="Contact" value={"3"} />
            </Tabs>
          </Box>
          <Stack className={"help-main-content"}>
            <TabPanel value={"1"}>
              <Stack className={"rules-box"}>
                <Box className={"rules-frame"}>
                  {terms.map((t, i) => (
                    <p key={i}>{t}</p>
                  ))}
                </Box>
              </Stack>
            </TabPanel>

            <TabPanel value={"2"}>
              <Stack className={"accordion-menu"}>
                {faq.map((item, i) => (
                  <Accordion key={i} className="cm-accordion">
                    <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                      <Typography>{item.question}</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Typography>{item.answer}</Typography>
                    </AccordionDetails>
                  </Accordion>
                ))}
              </Stack>
            </TabPanel>

            <TabPanel value={"3"}>
              <Stack className={"admin-letter-box"}>
                <Box className={"admin-letter-photo"}>
                  <Box
                    component="img"
                    src="/img/contact-barista.jpg"
                    alt="CoffeeMate barista"
                    className={"admin-letter-photo-img"}
                  />
                </Box>

                <Box className={"admin-letter-right"}>
                  <Box className={"admin-letter-intro"}>
                    <span>Feel free to ask questions ! </span>
                    <p>Questions, feedback, or a mishap with your order — send us a note.</p>
                  </Box>
                  <form className={"admin-letter-frame"} onSubmit={handleContactSubmit}>
                    <div className={"admin-input-box"}>
                      <label>Your name</label>
                      <input type={"text"} name={"memberNick"} placeholder={"Your name"} required />
                    </div>
                    <div className={"admin-input-box"}>
                      <label>Your email</label>
                      <input type={"email"} name={"memberEmail"} placeholder={"you@example.com"} required />
                    </div>
                    <div className={"admin-input-box"}>
                      <label>Message</label>
                      <textarea name={"memberMsg"} placeholder={"Your message"} required />
                    </div>
                    <Box display={"flex"} justifyContent={"flex-end"} sx={{ mt: "20px" }}>
                      <Button type={"submit"} variant="contained" className="contact-submit">
                        Send
                      </Button>
                    </Box>
                  </form>
                </Box>
              </Stack>
            </TabPanel>
          </Stack>
        </TabContext>
      </Container>
    </div>
  );
}