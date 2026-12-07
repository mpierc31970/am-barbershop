/// <reference path="../pb_data/types.d.ts" />
// The site moved to barbertest.needtobeedgy.com: the sign-in code email's logo follows.
const OLD = "https://barber.needtobeedgy.com/";
const NEW = "https://barbertest.needtobeedgy.com/";

migrate(
  (app) => {
    const users = app.findCollectionByNameOrId("users");
    users.otp.emailTemplate.body = users.otp.emailTemplate.body
      .split(OLD)
      .join(NEW);
    app.save(users);
  },
  (app) => {
    const users = app.findCollectionByNameOrId("users");
    users.otp.emailTemplate.body = users.otp.emailTemplate.body
      .split(NEW)
      .join(OLD);
    app.save(users);
  },
);
