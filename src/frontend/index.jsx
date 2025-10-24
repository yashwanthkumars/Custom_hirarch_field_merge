import React, { useState, useEffect } from 'react';
import ForgeReconciler, { Text, Stack, Heading } from "@forge/react";
import { view } from '@forge/bridge';


const View = () => {
  const [fieldValue, setFieldValue] = useState(null);

  useEffect(() => {
    // Get the selected field value from context
    view.getContext().then((context) => { 
      setFieldValue(context.extension.fieldValue);
    });
  }, []);

  return (
    <Stack space="space.100">
      <Text>{fieldValue || 'No issue selected'}</Text>
    </Stack>
  );
};

ForgeReconciler.render(<View />);