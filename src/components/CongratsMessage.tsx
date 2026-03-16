import { Alert } from "@mantine/core";

function CongratsMessage() {
  return (
    <Alert color="teal" title="All done" radius="md" variant="light">
      <strong>
        Congratulations! You have completed all your tasks for today. Great job!
      </strong>
    </Alert>
  );
}

export default CongratsMessage;
