/* eslint-disable @typescript-eslint/no-var-requires */
/* eslint-disable strict */

'use strict';
// configure chai
const chai = require('chai');
chai.use(require('sinon-chai').default);
chai.use(require('chai-subset'));

chai.config.truncateThreshold = 0;
