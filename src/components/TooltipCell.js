import React from 'react';
import Tooltip from '@material-ui/core/Tooltip';

const TooltipCell = ({ value, children, ...props }) => (
  <Tooltip title={value || ''} arrow {...props}>
    <span>{children || value}</span>
  </Tooltip>
);

export default TooltipCell;