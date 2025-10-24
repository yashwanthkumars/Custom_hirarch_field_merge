import React, { useState, useCallback, useEffect } from 'react';
import ForgeReconciler, { Select } from '@forge/react';
import { CustomFieldEdit } from '@forge/react/jira';
import { view, requestJira } from '@forge/bridge';

const Edit = () => {
  const [value, setValue] = useState('');
  const [selectOptions, setSelectOptions] = useState([]);
  const [loading, setLoading] = useState(false);

  const onSubmit = useCallback(async () => {
    try {
      await view.submit(value);
    } catch (e) {
      console.error(e);
    }
  }, [view, value]);

  // Fetch issue keys from Jira API
  useEffect(() => {
    const fetchIssueKeys = async () => {
      setLoading(true);
      try {
        const jql = 'created >= -30d order by created DESC';

        // Use the same working API call as in index.jsx
        const response = await requestJira(
          `/rest/api/3/search/jql?jql=${encodeURIComponent(jql)}&fields=id,key,issuetype&expand=renderedFields,names`,
          { method: 'GET' }
        );

        // Parse JSON from the Response object
        const data = await response.json();

        if (data.issues) {
          // Convert issue keys to select options with issue type symbols
          const options = data.issues.map(issue => {
            const issueType = issue.fields?.issuetype?.name?.toLowerCase() || '';
            let symbol = '';
            
            // Map issue types to symbols based on your image
            switch (issueType) {
              case 'epic':
                symbol = '🟣';
                break;
              case 'initiative':
                symbol = '☑️';
                break;
              case 'ask a question':
                symbol = '❓';
                break;
              case 'bug':
                symbol = '🐛';
                break;
              case 'emailed request':
                symbol = '📧';
                break;
              case 'subtask':
              case 'sub-task':
                symbol = '🔗';
                break;
              default:
                symbol = '📋'; // Default symbol for other issue types
            }
            
            return {
              label: `${symbol} ${issue.key}`, // Display symbol + issue key
              value: issue.key  // Use the issue key as the value
            };
          });
          
          setSelectOptions(options);
          console.log('Loaded issue key options with symbols:', options);
        }
      } catch (err) {
        console.error('Failed to fetch issue keys:', err);
        // Fallback to empty options on error
        setSelectOptions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchIssueKeys();
  }, []);

  const handleOnChange = useCallback((e) => {
    setValue(e.value);
  }, []);

  return (
    <CustomFieldEdit onSubmit={onSubmit} hideActionButtons>
      <Select 
        appearance="default" 
        options={selectOptions} 
        onChange={handleOnChange}
        isLoading={loading}
        placeholder={loading ? "Loading issues..." : "Select an issue"}
      />
    </CustomFieldEdit>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <Edit />
  </React.StrictMode>
);