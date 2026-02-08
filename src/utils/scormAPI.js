class ScormAPI {
  constructor() {
    this.initialized = false;
    this.scormVersion = null;
  }

  initialize() {
    try {
      if (window.API) {
        this.scormVersion = '1.2';
        const result = window.API.LMSInitialize('');
        this.initialized = result === 'true';

        if (this.initialized) {
          window.API.LMSSetValue('cmi.core.lesson_status', 'incomplete');
          window.API.LMSSetValue('cmi.core.score.min', '0');
          window.API.LMSSetValue('cmi.core.score.max', '1000');
          window.API.LMSCommit('');
        }

        return this.initialized;
      }

      if (window.API_1484_11) {
        this.scormVersion = '2004';
        const result = window.API_1484_11.Initialize('');
        this.initialized = result === 'true';

        if (this.initialized) {
          window.API_1484_11.SetValue('cmi.completion_status', 'incomplete');
          window.API_1484_11.SetValue('cmi.score.min', '0');
          window.API_1484_11.SetValue('cmi.score.max', '1000');
          window.API_1484_11.Commit('');
        }

        return this.initialized;
      }

      console.warn('SCORM API not found - running in standalone mode');
      return false;
    } catch (error) {
      console.error('SCORM initialization error:', error);
      return false;
    }
  }

  setValue(key, value) {
    if (!this.initialized) return false;

    try {
      if (this.scormVersion === '1.2') {
        const result = window.API.LMSSetValue(key, value);
        window.API.LMSCommit('');
        return result === 'true';
      } else if (this.scormVersion === '2004') {
        const result = window.API_1484_11.SetValue(key, value);
        window.API_1484_11.Commit('');
        return result === 'true';
      }
    } catch (error) {
      console.error('SCORM setValue error:', error);
      return false;
    }
  }

  getValue(key) {
    if (!this.initialized) return null;

    try {
      if (this.scormVersion === '1.2') {
        return window.API.LMSGetValue(key);
      } else if (this.scormVersion === '2004') {
        return window.API_1484_11.GetValue(key);
      }
    } catch (error) {
      console.error('SCORM getValue error:', error);
      return null;
    }
  }

  setScore(score) {
    if (this.scormVersion === '1.2') {
      this.setValue('cmi.core.score.raw', score.toString());
    } else if (this.scormVersion === '2004') {
      this.setValue('cmi.score.raw', score.toString());
    }
  }

  setStatus(status) {
    if (this.scormVersion === '1.2') {
      this.setValue('cmi.core.lesson_status', status);
    } else if (this.scormVersion === '2004') {
      this.setValue('cmi.completion_status', status === 'incomplete' ? 'incomplete' : 'completed');
      if (status === 'passed' || status === 'failed') {
        this.setValue('cmi.success_status', status);
      }
    }
  }

  setLocation(location) {
    if (this.scormVersion === '1.2') {
      this.setValue('cmi.core.lesson_location', location);
    } else if (this.scormVersion === '2004') {
      this.setValue('cmi.location', location);
    }
  }

  saveSuspendData(data) {
    const jsonData = JSON.stringify(data);
    this.setValue('cmi.suspend_data', jsonData);
  }

  getSuspendData() {
    let data = this.getValue('cmi.suspend_data');
    try {
      return data ? JSON.parse(data) : null;
    } catch (error) {
      return null;
    }
  }

  terminate() {
    if (!this.initialized) return false;

    try {
      if (this.scormVersion === '1.2') {
        const result = window.API.LMSFinish('');
        this.initialized = false;
        return result === 'true';
      } else if (this.scormVersion === '2004') {
        const result = window.API_1484_11.Terminate('');
        this.initialized = false;
        return result === 'true';
      }
    } catch (error) {
      console.error('SCORM termination error:', error);
      return false;
    }
  }
}

const scormAPI = new ScormAPI();
export default scormAPI;
