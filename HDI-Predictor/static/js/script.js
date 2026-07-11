function fillSample(le, eys, mys, gni) {
    document.getElementById('life_expectancy').value = le;
    document.getElementById('expected_schooling').value = eys;
    document.getElementById('mean_schooling').value = mys;
    document.getElementById('gni_per_capita').value = gni;

    document.querySelectorAll('.form-input').forEach(function(el) {
        el.classList.add('input-flash');
        setTimeout(function() { el.classList.remove('input-flash'); }, 500);
    });
}

document.addEventListener('DOMContentLoaded', function() {
    var form = document.getElementById('predictForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            var isValid = true;
            var fields = [
                { id: 'life_expectancy', min: 20, max: 90, name: 'Life Expectancy' },
                { id: 'expected_schooling', min: 0, max: 25, name: 'Expected Years of Schooling' },
                { id: 'mean_schooling', min: 0, max: 20, name: 'Mean Years of Schooling' },
                { id: 'gni_per_capita', min: 100, max: 200000, name: 'GNI Per Capita' }
            ];

            document.querySelectorAll('.form-input').forEach(function(el) {
                el.style.borderColor = '';
            });

            fields.forEach(function(field) {
                var input = document.getElementById(field.id);
                var val = parseFloat(input.value);

                if (isNaN(val)) {
                    input.style.borderColor = '#ef4444';
                    isValid = false;
                } else if (val < field.min || val > field.max) {
                    input.style.borderColor = '#ef4444';
                    isValid = false;
                }
            });

            if (!isValid) {
                e.preventDefault();
                return;
            }

            var btn = document.getElementById('submitBtn');
            var btnText = document.getElementById('btnText');
            var btnSpinner = document.getElementById('btnSpinner');
            btn.disabled = true;
            btnText.classList.add('d-none');
            btnSpinner.classList.remove('d-none');
        });
    }
});
